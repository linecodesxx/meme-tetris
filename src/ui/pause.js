import $ from 'jquery'

let pauseOverlay = null
let escapeListener = null

export function togglePause(show) {
  console.log("togglePause called with show =", show)

  if (show && !pauseOverlay) {
    console.log("Showing pause overlay")

    pauseOverlay = $('<div>').css({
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

    pauseOverlay.html(`
      <div style="color: white; font-size: 48px; font-family: Arial; margin-bottom: 40px; font-weight: bold;">
        ПАУЗА
      </div>
      <div style="color: white; font-size: 20px; font-family: Arial; margin-bottom: 30px;">
        Нажми P или ESC для продолжения
      </div>
      <button id="continueBtn" style="padding: 15px 30px; font-size: 24px; cursor: pointer; background-color: #00ffcc; border: none; border-radius: 5px; font-weight: bold;">
        Продолжить
      </button>
    `)

    $('body').append(pauseOverlay)

    // кнопка
    $('#continueBtn').on('click', (e) => {
      e.preventDefault()
      console.log("Continue button clicked")
      $(document).trigger('resumeGame')
    })

    // ESC listener (оставляем чистый JS — jQuery тут не нужен)
    escapeListener = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        console.log("Escape pressed during pause")
        $(document).trigger('resumeGame')
      }
    }

    $(document).on('keydown', escapeListener)
  }

  else if (!show && pauseOverlay) {
    console.log("Hiding pause overlay")

    pauseOverlay.remove()
    pauseOverlay = null

    if (escapeListener) {
      $(document).off('keydown', escapeListener)
      escapeListener = null
    }
  }
}