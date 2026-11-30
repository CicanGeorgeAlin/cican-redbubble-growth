const PNG_SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];
const MAX_BYTES = 50 * 1024 * 1024;
const MAX_DIMENSION = 13500;
const MAX_PIXELS = 100000000;

function u32be(bytes, offset) {
  return bytes[offset] * 0x1000000 + (bytes[offset + 1] << 16) + (bytes[offset + 2] << 8) + bytes[offset + 3];
}
function u24le(bytes, offset) {
  return bytes[offset] + (bytes[offset + 1] << 8) + (bytes[offset + 2] << 16);
}
function dimensions(bytes) {
  if (bytes.length >= 24 && PNG_SIGNATURE.every((value, i) => bytes[i] === value) &&
      String.fromCharCode(...bytes.slice(12, 16)) === "IHDR") {
    return { mimeType: "image/png", width: u32be(bytes, 16), height: u32be(bytes, 20), extension: "png" };
  }
  if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
    let offset = 2;
    while (offset + 4 <= bytes.length) {
      if (bytes[offset] !== 0xff) throw new Error("Malformed JPEG marker sequence.");
      while (offset < bytes.length && bytes[offset] === 0xff) offset++;
      if (offset >= bytes.length) break;
      const marker = bytes[offset++];
      if (marker === 0xd9 || marker === 0xda) break;
      if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
      if (offset + 2 > bytes.length) break;
      const length = (bytes[offset] << 8) | bytes[offset + 1];
      if (length < 2 || offset + length > bytes.length) throw new Error("Malformed JPEG segment.");
      const isFrame = [0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker);
      if (isFrame) {
        if (length < 7) throw new Error("Malformed JPEG frame header.");
        return { mimeType: "image/jpeg", height: (bytes[offset + 3] << 8) | bytes[offset + 4], width: (bytes[offset + 5] << 8) | bytes[offset + 6], extension: "jpg" };
      }
      offset += length;
    }
    throw new Error("JPEG dimensions could not be read.");
  }
  if (bytes.length >= 30 && String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...bytes.slice(8, 12)) === "WEBP") {
    const chunk = String.fromCharCode(...bytes.slice(12, 16));
    if (chunk === "VP8X") {
      return { mimeType: "image/webp", width: u24le(bytes, 24) + 1, height: u24le(bytes, 27) + 1, extension: "webp" };
    }
    if (chunk === "VP8 " && bytes.length >= 30 && bytes[23] === 0x9d && bytes[24] === 0x01 && bytes[25] === 0x2a) {
      return { mimeType: "image/webp", width: ((bytes[27] & 0x3f) << 8) | bytes[26], height: ((bytes[29] & 0x3f) << 8) | bytes[28], extension: "webp" };
    }
    if (chunk === "VP8L" && bytes.length >= 25 && bytes[20] === 0x2f) {
      const b1 = bytes[21], b2 = bytes[22], b3 = bytes[23], b4 = bytes[24];
      return { mimeType: "image/webp", width: 1 + b1 + ((b2 & 0x3f) << 8), height: 1 + (b2 >> 6) + (b3 << 2) + ((b4 & 0x0f) << 10), extension: "webp" };
    }
    throw new Error("Unsupported or malformed WebP image.");
  }
  throw new Error("Only genuine PNG, JPEG and WebP images are supported.");
}

export function validateArtworkBytes(input) {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  if (!bytes.length || bytes.length > MAX_BYTES) throw new Error("Artwork must be between 1 byte and 50 MiB.");
  const result = dimensions(bytes);
  if (!Number.isInteger(result.width) || !Number.isInteger(result.height) ||
      result.width < 1 || result.height < 1 || result.width > MAX_DIMENSION || result.height > MAX_DIMENSION || result.width * result.height > MAX_PIXELS) {
    throw new Error("Image dimensions must be between 1 and 13,500 pixels on each side and no more than 100 megapixels total.");
  }
  return { ...result, byteSize: bytes.byteLength };
}
