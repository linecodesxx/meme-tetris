declare module "./ui/gameOver" {
  export function gameOver(): void;
}

declare module "./ui/pause" {
  export function togglePause(show: boolean): void;
}

declare module "./ui/score" {
  export function initScoreHUD(): unknown;
  export function addScore(linesCleared: number): void;
  export function getScore(): number;
  export function resetScore(): void;
  export function scoreOverlay(): unknown;
}
