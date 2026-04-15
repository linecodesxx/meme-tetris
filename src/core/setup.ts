import * as THREE from "three";
import $ from "jquery";

import { OrbitControls } from "three/examples/jsm/Addons.js";
import { COLS, ROWS, scene } from "./config";
import { toSceneY } from "./helper";

const MOBILE_BREAKPOINT = 900;

function isMobile() {
  return window.innerWidth <= MOBILE_BREAKPOINT;
}

const gameShell = document.getElementById("game-shell");

export const camera = new THREE.PerspectiveCamera(
  100,
  window.innerWidth / window.innerHeight,
  0.4,
  1000,
);

camera.position.set(COLS / 2, toSceneY(ROWS, ROWS / 2) + 5, 15);
camera.lookAt(COLS / 2, toSceneY(ROWS, ROWS / 2), 0);

const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 900;

export const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(CANVAS_WIDTH, CANVAS_HEIGHT, false);

const isMobileDevice = isMobile();
renderer.domElement.style.cssText = `
  display: block;
  background: #0a0a0a;
  width: 100%;
  height: 100%;
  touch-action: none;
  ${!isMobileDevice ? `
    border: 3px solid #00ffcc;
    border-radius: 10px;
    box-shadow: 0 0 20px rgba(0, 255, 204, 0.5);
  ` : ''}
`;

if (!gameShell) {
  throw new Error("Game shell not found");
}

const GAME_SHELL = gameShell;

$(GAME_SHELL).append(renderer.domElement);

export const controls = new OrbitControls(camera, renderer.domElement);
controls.enablePan = false;
controls.enableRotate = false;
controls.enableZoom = false;

const light = new THREE.DirectionalLight(0xffffff, 4);
light.position.set(10, 30, 40);
scene.add(light);

controls.target.set(COLS / 2, toSceneY(ROWS, ROWS / 2), 0);

function resizeRenderer() {
  const shellWidth = GAME_SHELL.clientWidth || CANVAS_WIDTH;
  let shellHeight: number;

  if (isMobile()) {
    shellHeight = window.innerHeight;
    GAME_SHELL.style.height = `${shellHeight}px`;
  } else {
    const rawHeight = Math.min(window.innerHeight - 32, shellWidth * (CANVAS_HEIGHT / CANVAS_WIDTH));
    shellHeight = Math.max(rawHeight, 320);
    GAME_SHELL.style.height = `${shellHeight}px`;
  }

  camera.aspect = shellWidth / shellHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(shellWidth, shellHeight, false);
}

resizeRenderer();
window.addEventListener("resize", resizeRenderer);
