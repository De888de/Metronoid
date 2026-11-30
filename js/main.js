import { initHub } from './state.js';
import { updateGame, drawGame, moveLeft, moveRight } from './gameplay.js';

const splash = document.getElementById('splash');
const startScreen = document.getElementById('startScreen');
const startBtn = document.getElementById('startBtn');

// Сплэш -> Заставка
splash.addEventListener('click', () => {
    splash.style.opacity = '0';
    setTimeout(() => {
        splash.style.display = 'none';
        startScreen.style.display = 'flex';
    }, 400);
});

// Заставка -> Меню
startBtn.addEventListener('click', () => {
    startScreen.style.opacity = '0';
    setTimeout(() => {
        startScreen.style.display = 'none';
        document.getElementById('screen-hub').style.display = 'flex';
        initHub();
    }, 400);
});

// Игровой цикл
function loop() {
    updateGame();
    drawGame();
    requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// Управление
const canvas = document.getElementById('gameCanvas');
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
