import { DoubleSide, MeshPhysicalMaterial } from 'three';

export const material = new MeshPhysicalMaterial({
  color: 0xff6a00,        // warm orange tint
  emissive: 0x1a0500,     // very subtle deep orange glow
  reflectivity: 0.3,
  roughness: 0.45,        // frosted — higher = more diffuse/blurry
  metalness: 0.0,         // frosted glass has no metalness
  transparent: true,
  opacity: 0.85,          // slightly more opaque for frosted feel
  transmission: 0.88,     // still transmits light but less crisp
  thickness: 0.8,         // thicker feel adds more color depth
  ior: 1.45,              // slightly denser glass
  dispersion: 1.5,        // toned down — frosted diffuses more than it disperses
  side: DoubleSide,
});