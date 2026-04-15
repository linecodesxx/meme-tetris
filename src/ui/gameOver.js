import $ from 'jquery';

import { ROWS, COLS, grid } from "../core/config";
import { piece } from "../shapes/fieldBlocksPool";
import { randomShape } from "../core/helper";

let gameOverOverlay = null

export function gameOver() {
  if (gameOverOverlay) return

  let score = $('#score-value')

  gameOverOverlay = $('<div>').css({
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0,0,0,0.8)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  })

  gameOverOverlay.html(`
    <div style="color: white; font-size: 48px; font-family: Arial; margin-bottom: 20px;">
      GAME OVER
    </div>
    <span style="color: white; font-size: 24px; font-family: Arial; margin-bottom: 30px;">
      Your score: ${score.text()}
    </span>
    <button id="restartBtn" style="padding: 15px 30px; font-size: 24px; cursor: pointer;">
      RESTART
    </button>
  `)

  $('body').append(gameOverOverlay)

  $('#restartBtn').on('click', () => {
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        grid[y][x] = 0
      }
    }

    const newPiece = randomShape()
    piece.shape = newPiece.shape
    piece.color = newPiece.color
    piece.x = 4
    piece.y = 0

    gameOverOverlay.remove()
    gameOverOverlay = null
  })
}