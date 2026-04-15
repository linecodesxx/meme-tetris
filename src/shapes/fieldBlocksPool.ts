import * as THREE from "three";
import { createBlockPool } from "./createBlock";
import { toSceneY } from "../core/helper";
import { ROWS, COLS, grid } from "../core/config";
import { randomShape } from "../core/helper";
import type { ShapeInfo } from "../types/types";

// ================= ПУЛ БЛОКОВ =================
export const MAX_FIELD_BLOCKS = ROWS * COLS;
const MAX_PIECE_BLOCKS = 16;

export const fieldBlocksPool = createBlockPool(MAX_FIELD_BLOCKS, 0xffffff);
export const pieceBlocksPool = createBlockPool(MAX_PIECE_BLOCKS, 0x00ffcc);

// ================= ТЕКУЩАЯ ФИГУРА =================
export let piece: ShapeInfo & { x: number; y: number } = {
  ...randomShape(),
  x: 4,
  y: 0,
};
// ================= РЕНДЕР ФИГУРЫ =================
export function drawPiece() {
  let i = 0;
  piece.shape.forEach((row, rowY) => {
    row.forEach((val, x) => {
      if (val) {
        const cube = pieceBlocksPool[i];
        cube.position.set(
          x + piece.x + 0.5,
          toSceneY(ROWS, piece.y + rowY) - 0.5,
          0,
        );
        (cube.material as THREE.MeshStandardMaterial).color.setHex(piece.color);
        cube.visible = true;
        i++;
      }
    });
  });
  for (let j = i; j < MAX_PIECE_BLOCKS; j++) {
    pieceBlocksPool[j].visible = false;
  }
}
// ================= ПРОВЕРКА =================
export function isValid(dx: number, dy: number) {
  return isValidAt(piece.x + dx, piece.y + dy, piece.shape);
}
export function isValidAt(px: number, py: number, shape: number[][]) {
  for (let rowY = 0; rowY < shape.length; rowY++) {
    for (let x = 0; x < shape[rowY].length; x++) {
      if (!shape[rowY][x]) continue;
      const newX = px + x;
      const newY = py + rowY;
      if (newX < 0 || newX >= COLS) return false;
      if (newY < 0) continue;
      if (newY >= ROWS) return false;
      if (grid[newY][newX]) return false;
    }
  }
  return true;
}
// ================= ФИКСАЦИЯ =================
export function merge() {
  piece.shape.forEach((row, rowY) => {
    row.forEach((val, x) => {
      if (val) {
        const gy = piece.y + rowY;
        if (gy >= 0 && gy < ROWS) grid[gy][piece.x + x] = piece.color;
      }
    });
  });
}
