import $ from 'jquery'

let scoreHUD = null
let currentScore = 0

const POINTS_PER_LINE = {
  1: 100,
  2: 300,
  3: 500,
  4: 800,
}

/**
 * Инициализируем или получаем HUD элемент для отображения счёта
 */
export function initScoreHUD() {
  if (!scoreHUD) {
    scoreHUD = $('#score-value')

    if (scoreHUD.length === 0) {
      throw new Error("Score HUD element (#score-value) not found")
    }
  }

  return scoreHUD
}

/**
 * Возвращаем текущий счёт
 */
export function getScore() {
  return currentScore
}
/**
 * Добавляем очки за очищенные линии
 */
export function addScore(linesCleared) {
  if (linesCleared > 0 && linesCleared <= 4) {
    const points = POINTS_PER_LINE[linesCleared]

    currentScore += points
    updateScoreDisplay()

    console.log(`📈 +${points} очков! Всего: ${currentScore}`)
  }
}

/**
 * Обновляем текст в HUD
 */
function updateScoreDisplay() {
  if (!scoreHUD) {
    initScoreHUD()
  }

  if (scoreHUD) {
    scoreHUD.text(currentScore.toString())
  }
}

/**
 * Сбрасываем счёт (для новой игры)
 */
export function resetScore() {
  currentScore = 0
  updateScoreDisplay()

  console.log("🔄 Счёт сброшен")
}

/**
 * Экспортируем для совместимости со старым кодом
 */
export function scoreOverlay() {
  return initScoreHUD()
}