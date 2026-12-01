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
window.showRouteMap = async function(routeStartId, routeEndId, routeLineId) {
    const container = document.getElementById('map-container');
    if (!container) return;
    
    try {
        const response = await fetch('assets/metro_map.svg');
        if (!response.ok) throw new Error('SVG not found');
        const svgText = await response.text();
        container.innerHTML = svgText;
        
        const svg = container.querySelector('svg');
        if (!svg) return;
        
        // Если параметров нет — просто показываем карту без выделения
        if (!routeStartId || !routeEndId || !routeLineId) {
            svg.querySelectorAll('polyline, circle, text, polygon').forEach(el => {
                el.style.opacity = '0.6';
            });
            svg.style.width = '100%';
            svg.style.height = '100%';
            return;
        }
        
        // 1. Гасим всё до 10%
        svg.querySelectorAll('polyline, circle, text, polygon').forEach(el => {
            el.style.transition = 'opacity 0.5s ease';
            el.style.opacity = '0.1';
        });
        
        // 2. Зажигаем ТОЛЬКО нужную линию
        const line = svg.querySelector('#' + routeLineId);
        if (line) {
            line.style.opacity = '1';
            line.style.strokeDasharray = '15';
            line.style.animation = 'dash-route 1.5s linear infinite';
            line.style.filter = 'url(#glow)';
        }
        
        // 3. Зажигаем станции на этой линии (по координатам)
        // Находим все кружки, которые лежат на пути линии (упрощенно: просто зажигаем все на линии)
        // Для простоты зажигаем все станции, которые находятся рядом с линией
        // Но лучше просто зажигать все станции, чтобы не усложнять
        svg.querySelectorAll('circle').forEach(circle => {
            circle.style.opacity = '0.8';
        });
        
        // 4. Ярко выделяем стартовую и конечную станции
        const startEl = svg.querySelector('#' + routeStartId);
        const endEl = svg.querySelector('#' + routeEndId);
        
        if (startEl) {
            startEl.style.opacity = '1';
            startEl.style.fill = '#00ff88';
            startEl.style.r = '12';
            startEl.style.filter = 'url(#glow)';
            startEl.style.animation = 'pulse-station 1.5s infinite alternate';
        }
        
        if (endEl) {
            endEl.style.opacity = '1';
            endEl.style.fill = '#ffcc00';
            endEl.style.r = '12';
            endEl.style.filter = 'url(#glow)';
            endEl.style.animation = 'pulse-station 1.5s infinite alternate 0.5s';
        }
        
        // 5. Подсвечиваем текст только для стартовой и конечной станций
        const startX = startEl ? parseFloat(startEl.getAttribute('cx')) : 0;
        const startY = startEl ? parseFloat(startEl.getAttribute('cy')) : 0;
        const endX = endEl ? parseFloat(endEl.getAttribute('cx')) : 0;
        const endY = endEl ? parseFloat(endEl.getAttribute('cy')) : 0;
        
        svg.querySelectorAll('text').forEach(text => {
            const x = parseFloat(text.getAttribute('x'));
            const y = parseFloat(text.getAttribute('y'));
            const distStart = Math.sqrt((x - startX) ** 2 + (y - startY) ** 2);
            const distEnd = Math.sqrt((x - endX) ** 2 + (y - endY) ** 2);
            
            if (distStart < 100 || distEnd < 100) {
                text.style.opacity = '1';
                text.style.fontSize = '18px';
                text.style.fill = '#fff';
                text.style.fontWeight = 'bold';
                text.style.filter = 'drop-shadow(0 0 5px #00ff88)';
            }
        });
        
        svg.style.width = '100%';
        svg.style.height = '100%';
        svg.style.objectFit = 'contain';
        
    } catch (error) {
        console.error('Ошибка загрузки карты:', error);
        container.innerHTML = '<div style="color:#fff; padding:20px; text-align:center;">Карта в пути...</div>';
    }
};
