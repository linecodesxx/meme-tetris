import { SHAPES, randomColor } from "../shapes/shapes";
import type { ShapeInfo } from '../types/types';

export function randomShape(): ShapeInfo {
  const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  return {
    shape: shape.shape,
    color: randomColor(),
  };
}

export function toSceneY(ROWS: number, y: number) {
  return ROWS - y;
}