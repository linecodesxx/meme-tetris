import { camera, renderer, controls } from "./core/setup";
import { rotateShape } from "./shapes/shapeControl";
import { randomShape } from "./core/helper";
import { clearLines, drawField, drawGrid } from "./render/grid/gridLines";
import { isValid, piece, merge, isValidAt, drawPiece } from "./shapes/fieldBlocksPool";
import { scene } from "./core/config";

const ICONS = {
  rotate: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
  arrowDown: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>`,
  pause: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/></svg>`,
  play: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
};
// @ts-ignore legacy JS module
import { gameOver } from "./ui/gameOver";
// @ts-ignore legacy JS module
import { togglePause } from "./ui/pause";
// @ts-ignore legacy JS module
import { initScoreHUD, addScore } from "./ui/score";

import $ from "jquery";

let isPaused = false;
let isFastDropping = false;

const gameSurface = renderer.domElement;
const MOVE_THRESHOLD = 30;
const TAP_DISTANCE_THRESHOLD = 15;

let touchStartX = 0;
let touchStartY = 0;
let lastPieceX = 0;
let touchMoved = false;

initScoreHUD();

$(document).ready(() => {
  $("#rotate-btn").html(ICONS.rotate);
  $("#drop-btn").html(ICONS.arrowDown);
  $("#pause-btn").html(ICONS.pause);
});

$(document).on("click", "#rotate-btn", (e) => {
  e.stopPropagation();
  rotateCurrentPiece();
});

$(document).on("pointerdown", "#drop-btn", (e) => {
  e.stopPropagation();
  setFastDrop(true);
});

$(document).on("pointerup pointerleave", "#drop-btn", () => {
  setFastDrop(false);
});

$(document).on("click", "#pause-btn", (e) => {
  e.stopPropagation();
  isPaused = !isPaused;
  togglePause(isPaused);
  $("#pause-btn").html(isPaused ? ICONS.play : ICONS.pause);
});

function movePiece(dx: number) {
  if (isPaused) return;
  if (isValid(dx, 0)) piece.x += dx;
}

function rotateCurrentPiece() {
  if (isPaused) return;

  const rotatedShape = rotateShape(piece.shape);
  if (isValidAt(piece.x, piece.y, rotatedShape)) {
    piece.shape = rotatedShape;
  }
}

function setFastDrop(active: boolean) {
  isFastDropping = active;
}

$(document).on("keydown", (e) => {
  if (e.key === "Escape") {
    e.preventDefault();
    isPaused = !isPaused;
    togglePause(isPaused);
    return;
  }

  if (isPaused) return;

  if (e.key === "ArrowLeft") movePiece(-1);
  if (e.key === "ArrowRight") movePiece(1);
  if (e.key === "ArrowDown") setFastDrop(true);
  if (e.key === "ArrowUp") rotateCurrentPiece();
});

$(document).on("keyup", (e) => {
  if (e.key === "ArrowDown") {
    setFastDrop(false);
  }
});

$(document).on("resumeGame", () => {
  isPaused = false;
  setFastDrop(false);
  togglePause(false);
});

$(gameSurface).on("pointerdown", (event) => {
  const e = event as unknown as PointerEvent;
  if (e.pointerType !== "touch" || isPaused) return;

  touchStartX = e.clientX;
  touchStartY = e.clientY;
  lastPieceX = piece.x;
  touchMoved = false;
});

$(gameSurface).on("pointermove", (event) => {
  const e = event as unknown as PointerEvent;
  if (e.pointerType !== "touch") return;

  const deltaX = e.clientX - touchStartX;
  const deltaY = e.clientY - touchStartY;

  if (Math.abs(deltaX) > TAP_DISTANCE_THRESHOLD || Math.abs(deltaY) > TAP_DISTANCE_THRESHOLD) {
    touchMoved = true;
  }

  if (touchMoved) {
    const moveAmount = Math.floor(deltaX / MOVE_THRESHOLD);
    const targetX = lastPieceX + moveAmount;
    while (piece.x < targetX && isValid(1, 0)) {
      piece.x++;
    }
    while (piece.x > targetX && isValid(-1, 0)) {
      piece.x--;
    }
  }
});

$(gameSurface).on("pointerup pointercancel pointerleave", (event) => {
  const e = event as unknown as PointerEvent;
  if (e.pointerType !== "touch") return;

  setFastDrop(false);

  if (isPaused) return;

  if (!touchMoved) {
    rotateCurrentPiece();
  }
});

let dropCounter = 0;
const dropInterval = 500;
let lastTime = 0;

function update(time = 0) {
  if (isPaused) return;

  const delta = time - lastTime;
  lastTime = time;
  dropCounter += delta;

  const currentDropInterval = isFastDropping ? 45 : dropInterval;

  if (dropCounter > currentDropInterval) {
    if (isValid(0, 1)) {
      piece.y++;
    } else {
      merge();
      const clearedLines = clearLines();
      addScore(clearedLines);
      const newPiece = { ...randomShape(), x: 4, y: 0 };
      if (isValidAt(newPiece.x, newPiece.y, newPiece.shape)) {
        piece.shape = newPiece.shape;
        piece.color = newPiece.color;
        piece.x = newPiece.x;
        piece.y = newPiece.y;
      } else {
        gameOver();
      }
    }
    dropCounter = 0;
  }
}

drawGrid();

function animate(time: number) {
  requestAnimationFrame(animate);
  update(time);
  drawField();
  drawPiece();
  controls.update();
  renderer.render(scene, camera);
}

animate(0);
