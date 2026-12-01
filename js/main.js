import { initHub } from './state.js';
import { updateGame, drawGame, moveLeft, moveRight } from './gameplay.js';

const splash = document.getElementById('splash');
const startScreen = document.getElementById('startScreen');
const startBtn = document.getElementById('startBtn');

if (splash) {
    splash.addEventListener('click', () => {
        splash.style.opacity = '0';
        setTimeout(() => {
            splash.style.display = 'none';
            if (startScreen) startScreen.style.display = 'flex';
        }, 400);
    });
}

if (startBtn) {
    startBtn.addEventListener('click', () => {
        if (startScreen) startScreen.style.opacity = '0';
        setTimeout(() => {
            if (startScreen) startScreen.style.display = 'none';
            const hub = document.getElementById('screen-hub');
            if (hub) hub.style.display = 'flex';
            initHub();
        }, 400);
    });
}

function loop() {
    updateGame();
    drawGame();
    requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

const canvas = document.getElementById('gameCanvas');
if (canvas) {
    let touchStartX = 0;
    canvas.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    canvas.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 40) dx > 0 ? moveRight() : moveLeft();
    });
}

window.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'a') moveLeft();
    if (e.key === 'ArrowRight' || e.key === 'd') moveRight();
});

// --- ЛОГИКА КАРТЫ ---
window.showRouteMap = async function(routeStart, routeEnd) {
    const container = document.getElementById('map-container');
    if (!container) return;
    
    try {
        const response = await fetch('assets/metro_map.svg');
        if (!response.ok) throw new Error('SVG not found');
        const svgText = await response.text();
        container.innerHTML = svgText;
        
        const svg = container.querySelector('svg');
        if (!svg) return;
        
        // 1. Затемняем всё до 20%
        svg.querySelectorAll('polyline, circle, text, polygon').forEach(el => {
            el.style.transition = 'opacity 0.5s ease';
            el.style.opacity = '0.2';
        });
        
        // 2. Линии делаем чуть видимыми
        svg.querySelectorAll('polyline').forEach(line => {
            line.style.opacity = '0.4';
            line.style.strokeDasharray = '15';
            line.style.animation = 'dash-route 2s linear infinite';
        });
        
        // 3. Если переданы координаты старта и финиша — рисуем на них кружки
        if (routeStart && routeEnd) {
            // Создаем группу для маркеров, чтобы не привязываться к ID
            const markerGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            
            // Стартовый кружок (зеленый)
            const startCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            startCircle.setAttribute('cx', routeStart.x);
            startCircle.setAttribute('cy', routeStart.y);
            startCircle.setAttribute('r', '14');
            startCircle.setAttribute('fill', '#00ff88');
            startCircle.setAttribute('stroke', '#fff');
            startCircle.setAttribute('stroke-width', '3');
            startCircle.setAttribute('filter', 'url(#glow)');
            startCircle.style.animation = 'pulse-station 1.5s infinite alternate';
            
            // Финальный кружок (желтый)
            const endCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            endCircle.setAttribute('cx', routeEnd.x);
            endCircle.setAttribute('cy', routeEnd.y);
            endCircle.setAttribute('r', '14');
            endCircle.setAttribute('fill', '#ffcc00');
            endCircle.setAttribute('stroke', '#fff');
            endCircle.setAttribute('stroke-width', '3');
            endCircle.setAttribute('filter', 'url(#glow)');
            endCircle.style.animation = 'pulse-station 1.5s infinite alternate 0.5s';
            
            markerGroup.appendChild(startCircle);
            markerGroup.appendChild(endCircle);
            svg.appendChild(markerGroup);
        }
        
        svg.style.width = '100%';
        svg.style.height = '100%';
        svg.style.objectFit = 'contain';
        
    } catch (error) {
        console.error('Ошибка загрузки карты:', error);
        container.innerHTML = '<div style="color:#fff; padding:20px; text-align:center;">Карта в пути...</div>';
    }
};
