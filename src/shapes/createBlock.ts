import * as THREE from "three";
import { scene } from "../core/config";

const geometry = new THREE.BoxGeometry(1, 1, 1);

export function createBlock(x: number, y: number, color = 0x00ffcc) {
  const material = new THREE.MeshStandardMaterial({ color });
  const cube = new THREE.Mesh(geometry, material);
  cube.position.set(x + 0.5, y + 0.5, 0);
  scene.add(cube);
  return cube;
}

export function createBlockPool(size: number, color = 0x00ffcc) {
  const blocks: THREE.Mesh[] = [];
  for (let i = 0; i < size; i++) {
    const material = new THREE.MeshStandardMaterial({ color });
    const cube = new THREE.Mesh(geometry, material);
    cube.visible = false;
    scene.add(cube);
    blocks.push(cube);
  }
  return blocks;
}
