import test from "node:test";
import assert from "node:assert/strict";
import { validateArtworkBytes } from "../app/lib/image-validation.mjs";

function png(width, height) {
  const b = new Uint8Array(24);
  b.set([137,80,78,71,13,10,26,10],0);
  b.set([0,0,0,13,73,72,68,82],8);
  new DataView(b.buffer).setUint32(16,width,false);
  new DataView(b.buffer).setUint32(20,height,false);
  return b;
}
function jpeg(width, height) {
  return new Uint8Array([0xff,0xd8,0xff,0xc0,0x00,0x0b,0x08,(height>>8)&255,height&255,(width>>8)&255,width&255,0x03,0x01,0x11,0x00,0xff,0xd9]);
}
function webp(width, height) {
  const b = new Uint8Array(30);
  b.set([...Buffer.from("RIFF")],0); b.set([...Buffer.from("WEBP")],8); b.set([...Buffer.from("VP8X")],12);
  b[24]=(width-1)&255; b[25]=((width-1)>>8)&255; b[26]=((width-1)>>16)&255;
  b[27]=(height-1)&255; b[28]=((height-1)>>8)&255; b[29]=((height-1)>>16)&255;
  return b;
}

test("recognises PNG, JPEG and extended WebP from file bytes", () => {
  assert.deepEqual(validateArtworkBytes(png(2800,2800)), {mimeType:"image/png",width:2800,height:2800,extension:"png",byteSize:24});
  assert.equal(validateArtworkBytes(jpeg(1200,900)).mimeType,"image/jpeg");
  assert.deepEqual([validateArtworkBytes(webp(1600,1200)).width,validateArtworkBytes(webp(1600,1200)).height],[1600,1200]);
});

test("rejects disguised, empty, oversized and over-dimension artwork", () => {
  assert.throws(() => validateArtworkBytes(new Uint8Array([1,2,3])), /genuine PNG/);
  assert.throws(() => validateArtworkBytes(new Uint8Array()), /between 1 byte/);
  assert.throws(() => validateArtworkBytes(new Uint8Array(50*1024*1024+1)), /50 MiB/);
  assert.throws(() => validateArtworkBytes(png(13501,100)), /13,500/);\n  assert.throws(() => validateArtworkBytes(png(13500,13500)), /100 megapixels/);
});

test("rejects malformed JPEG and WebP headers", () => {
  assert.throws(() => validateArtworkBytes(new Uint8Array([0xff,0xd8,0xff,0xc0,0,1])), /Malformed JPEG/);
  const bad = webp(20,20); bad[12]=0;
  assert.throws(() => validateArtworkBytes(bad), /Unsupported or malformed WebP/);
});
