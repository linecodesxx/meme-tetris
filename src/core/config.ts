import * as THREE from "three";

export const ROWS = 20;
export const COLS = 10;
export const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
export const scene = new THREE.Scene();


