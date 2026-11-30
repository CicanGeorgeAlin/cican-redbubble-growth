export type ArtworkValidation = { mimeType: "image/png" | "image/jpeg" | "image/webp"; width: number; height: number; extension: "png" | "jpg" | "webp"; byteSize: number };
export function validateArtworkBytes(input: Uint8Array | ArrayBuffer): ArtworkValidation;
