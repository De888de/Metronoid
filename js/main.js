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

// --- ЛОГИКА КАРТЫ ---
window.showRouteMap = async function() {
    const container = document.getElementById('map-container');
    
    try {
        // Загружаем SVG
        const response = await fetch('assets/metro_map.svg');
        if (!response.ok) throw new Error('SVG not found');
        const svgText = await response.text();
        container.innerHTML = svgText;
        
        const svg = container.querySelector('svg');
        
        // 1. Затемняем все линии, станции и текст
        svg.querySelectorAll('polyline').forEach(line => {
            line.style.opacity = '0.3';
            line.style.filter = 'none';
        });
        svg.querySelectorAll('circle').forEach(circle => {
            circle.style.opacity = '0.3';
        });
        svg.querySelectorAll('text').forEach(text => {
            text.style.opacity = '0.3';
        });
        svg.querySelectorAll('polygon').forEach(poly => {
            poly.style.opacity = '0.3';
        });

        // 2. Подсвечиваем маршрут (все линии снова видимы)
        svg.querySelectorAll('polyline').forEach(line => {
            line.style.opacity = '1';
            line.style.filter = 'url(#glow)';
            line.style.strokeDasharray = '15';
            line.style.animation = 'dash-route 2s linear infinite';
        });
        
        // 3. Анимация станций (пульсация)
        svg.querySelectorAll('circle').forEach((circle, index) => {
            circle.style.opacity = '1';
            circle.style.animation = `pulse-station 1.5s infinite alternate ${index * 0.1}s`;
        });

        // 4. Возвращаем текст
        svg.querySelectorAll('text').forEach(text => {
            text.style.opacity = '1';
        });

        // Стили для карты внутри контейнера
        svg.style.width = '100%';
        svg.style.height = '100%';
        svg.style.objectFit = 'contain';
        
    } catch (error) {
        console.error('Ошибка загрузки карты:', error);
        container.innerHTML = '<div style="color:#fff; padding:20px; text-align:center;">Карта в пути...</div>';
    }
};
