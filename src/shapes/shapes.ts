import type { ShapeInfo } from "../types/types";

const COLORS = [
  0x00ffcc,
  0xff00cc,
  0xcc00ff,
  0x00ccff,
];

export const SHAPES: ShapeInfo[] = [
  {
    shape: [
      [1, 1],
      [1, 1],
    ],
    color: 0x00ffcc,
  }, // O
  {
    shape: [[1, 1, 1, 1]],
    color: 0x00ffcc,
  }, // I
  {
    shape: [
      [1, 1, 1],
      [0, 1, 0],
    ],
    color: 0x00ffcc,
  }, // T
  {
    shape: [
      [1, 1, 0],
      [1, 1, 1],
    ],
    color: 0x00ffcc,
  }, // S
  {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
    ],
    color: 0x00ffcc,
  }, // Z
  {
    shape: [
      [0, 1, 0],
      [1, 1, 0],
      [1, 0, 0],
    ],
    color: 0x00ffcc,
  }, // L
  {
    shape: [
      [1, 0, 0],
      [1, 1, 1],
    ],
    color: 0x00ffcc,
  }, // J
  {
    shape: [
      [1, 1, 1],
      [1, 1, 1]
    ],
    color: 0x00ffcc,
  }, // L

  {
    shape: [
      [0, 0, 1],
      [1, 1, 1],
    ],
    color: 0x00ffcc,
  }, // J
  {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 1, 0],
    ],
    color: 0x00ffcc,
  }, // Крест (5 блоков)
  {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 1, 0],
      [0, 1, 0],
    ],
    color: 0x00ffcc,
  }, // Крест христианский
  {
    shape: [
      [1, 1, 1],
      [1, 0, 1],
    ],
    color: 0x00ffcc,
  }, // U (5 блоков)
  {
    shape: [
      [1, 0],
      [1, 0],
      [1, 1],
    ],
    color: 0x00ffcc,
  }, // Маленькая L (4 блока)
  {
    shape: [
      [1, 1],
      [1, 0],
      [1, 0],
    ],
    color: 0x00ffcc,
  }, // Обратная маленькая L (4 блока)
];

export function randomColor(): number {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
}
