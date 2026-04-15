import * as THREE from "three";
import { grid, scene } from "../../core/config";
import { ROWS, COLS } from "../../core/config";
import { toSceneY } from "../../core/helper";
import { fieldBlocksPool, MAX_FIELD_BLOCKS } from "../../shapes/fieldBlocksPool";

let gridLinesGroup: THREE.Group | null = null;

export function drawGrid() {
  if (gridLinesGroup) {
    scene.remove(gridLinesGroup);
    gridLinesGroup.clear();
  }

  gridLinesGroup = new THREE.Group();
  const material = new THREE.LineBasicMaterial({ color: 0x444444 });

  for (let x = 0; x <= COLS; x++) {
    const points = [
      new THREE.Vector3(x, toSceneY(ROWS, 0), 0),
      new THREE.Vector3(x, toSceneY(ROWS, ROWS), 0),
    ];
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(geo, material);
    gridLinesGroup.add(line);
  }

  for (let y = 0; y <= ROWS; y++) {
    const worldY = toSceneY(ROWS, y);
    const points = [
      new THREE.Vector3(0, worldY, 0),
      new THREE.Vector3(COLS, worldY, 0),
    ];
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(geo, material);
    gridLinesGroup.add(line);
  }

  scene.add(gridLinesGroup);
}

// ================= ОЧИСТКА =================
export function clearLines() {
  let clearedCount = 0;
  for (let y = ROWS - 1; y >= 0; y--) {
    if (grid[y].every((cell) => cell)) {
      grid.splice(y, 1);
      grid.unshift(Array(COLS).fill(0));
      clearedCount++;
    }
  }
  return clearedCount;
}

// ================= РЕНДЕР ПОЛЯ =================
export function drawField() {
  let i = 0;
  grid.forEach((row, gridY) => {
    row.forEach((val, x) => {
      if (val) {
        const mesh = fieldBlocksPool[i];
        mesh.position.set(x + 0.5, toSceneY(ROWS, gridY) - 0.5, 0);
        (mesh.material as THREE.MeshStandardMaterial).color.setHex(val);
        mesh.visible = true;
        i++;
      }
    });
  });
  for (let j = i; j < MAX_FIELD_BLOCKS; j++) {
    fieldBlocksPool[j].visible = false;
  }
}
