import { initHub } from './state.js';
import { updateGame, drawGame, moveLeft, moveRight } from './gameplay.js';

const canvas = document.getElementById('gameCanvas');

// Запускаем меню выбора заданий
initHub();

function loop() {
    updateGame();
    drawGame();
    requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

let touchStartX = 0;
canvas.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
canvas.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) dx > 0 ? moveRight() : moveLeft();
});

window.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'a') moveLeft();
    if (e.key === 'ArrowRight' || e.key === 'd') moveRight();
});
