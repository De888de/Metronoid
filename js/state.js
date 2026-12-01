import { levels } from './levels.js';
import { startGameplay } from './gameplay.js';

export let gameState = 'MENU';
export let currentLevelIndex = 0;
export let currentStageIndex = 0;
export let levelData = levels[currentLevelIndex];

let totalHits = 0; 
let transferTimerId = null;
let transferTimeLeft = 0;
let mapTimerId = null;

function getCompletedLevels() {
    const saved = localStorage.getItem('metronoid_completed');
    return saved ? JSON.parse(saved) : [];
}

function markLevelCompleted(levelId) {
    const completed = getCompletedLevels();
    if (!completed.includes(levelId)) {
        completed.push(levelId);
        localStorage.setItem('metronoid_completed', JSON.stringify(completed));
    }
}

export function initHub() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    const completedLevels = getCompletedLevels();
    
    levels.forEach((lvl, index) => {
        const btn = document.createElement('button');
        btn.className = 'task-btn';
        const isDone = completedLevels.includes(lvl.id);
        const checkmark = isDone ? ' ✅' : '';
        
        btn.innerHTML = `${lvl.title}${checkmark}<small>${lvl.description}</small>`;
        if (isDone) {
            btn.style.borderColor = '#00ff88';
            btn.style.boxShadow = '0 0 10px rgba(0, 255, 136, 0.4)';
        }
        
        btn.addEventListener('click', () => {
            currentLevelIndex = index;
            levelData = levels[currentLevelIndex];
            currentStageIndex = 0;
            totalHits = 0;
            document.getElementById('screen-hub').style.display = 'none';
            startStage();
        });
        taskList.appendChild(btn);
    });

    const backBtn = document.getElementById('backToHubBtn');
    if (backBtn) {
        const newBackBtn = backBtn.cloneNode(true);
        backBtn.parentNode.replaceChild(newBackBtn, backBtn);
        newBackBtn.addEventListener('click', () => {
            document.getElementById('screen-result').style.display = 'none';
            document.getElementById('screen-hub').style.display = 'flex';
            initHub();
        });
    }
}

export function startStage() {
    const stage = levelData.stages[currentStageIndex];
    if (!stage) { endLevel('win'); return; }

    document.querySelectorAll('.overlay-screen').forEach(el => el.style.display = 'none');
    
    if (stage.type === 'map') {
        gameState = 'MAP';
        const screen = document.getElementById('screen-map');
        screen.style.display = 'flex';
        const textEl = screen.querySelector('.stage-text');
        if (textEl) textEl.innerText = stage.text;
        
        // Сначала загружаем карту, но не анимируем маршрут
        if (window.showRouteMap) {
            window.showRouteMap(null, null, null); // Передаем null, чтобы карта просто загрузилась
        }

        // Настраиваем кнопку "Проложить маршрут"
        const routeBtn = document.getElementById('routeBtn');
        if (routeBtn) {
            // Убираем старые обработчики
            const newBtn = routeBtn.cloneNode(true);
            routeBtn.parentNode.replaceChild(newBtn, routeBtn);
            newBtn.style.display = 'block';
            newBtn.innerText = 'ПРОЛОЖИТЬ МАРШРУТ 🗺️';
            newBtn.disabled = false;
            
            newBtn.addEventListener('click', () => {
                // При нажатии вызываем анимацию маршрута
                if (window.showRouteMap) {
                    window.showRouteMap(stage.routeStart, stage.routeEnd, stage.routeLine);
                }
                newBtn.innerText = 'МАРШРУТ ПРОЛОЖЕН ✅';
                newBtn.disabled = true;
                
                // Через 3 секунды переходим к следующему этапу (электричка)
                if (mapTimerId) clearTimeout(mapTimerId);
                mapTimerId = setTimeout(() => { 
                    currentStageIndex++; 
                    startStage(); 
                }, 3000);
            });
        }
        
    } else if (stage.type === 'train') {
        gameState = 'TRAIN';
        const screen = document.getElementById('screen-train');
        if (screen) {
            screen.style.display = 'flex';
            const textEl = screen.querySelector('.stage-text');
            if (textEl) textEl.innerText = stage.text;
        }
        setTimeout(() => { currentStageIndex++; startStage(); }, stage.duration);
        
    } else if (stage.type === 'transfer') {
        gameState = 'TRANSFER';
        const screen = document.getElementById('screen-transfer');
        screen.style.display = 'flex';
        screen.querySelector('.stage-text').innerText = stage.text;
        
        const btn = document.getElementById('transferBtn');
        const timerDisplay = document.getElementById('transferTimer');
        btn.style.display = 'block';
        timerDisplay.style.display = 'block';

        transferTimeLeft = stage.duration;
        timerDisplay.innerText = formatTime(transferTimeLeft);

        if (transferTimerId) clearInterval(transferTimerId);
        
        transferTimerId = setInterval(() => {
            transferTimeLeft -= 1000;
            timerDisplay.innerText = formatTime(transferTimeLeft);
            if (transferTimeLeft <= 0) {
                clearInterval(transferTimerId);
                proceedToNextStage();
            }
        }, 1000);

        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        
        newBtn.addEventListener('click', () => {
            clearInterval(transferTimerId);
            proceedToNextStage();
        });
        
        function proceedToNextStage() {
            newBtn.style.display = 'none';
            timerDisplay.style.display = 'none';
            currentStageIndex++;
            setTimeout(() => { startStage(); }, 500);
        }
        
    } else if (stage.type === 'gameplay') {
        gameState = 'GAMEPLAY';
        document.getElementById('gameCanvas').style.display = 'block';
        document.getElementById('ui').style.display = 'flex';
        startGameplay(stage.duration, stage.speed, (hitsThisStage) => {
            totalHits += hitsThisStage;
        });
    }
}

function formatTime(ms) {
    let totalSec = Math.ceil(ms / 1000);
    let m = Math.floor(totalSec / 60).toString().padStart(2, '0');
    let s = (totalSec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

export function endLevel(status) {
    gameState = 'RESULT';
    document.getElementById('gameCanvas').style.display = 'none';
    document.getElementById('ui').style.display = 'none';
    const resScreen = document.getElementById('screen-result');
    resScreen.style.display = 'flex';
    
    let finalText = "";
    let color = "#fff";
    
    if (status === 'fail') {
        finalText = levelData.endings.fail;
        color = "#ff4444";
    } else {
        markLevelCompleted(levelData.id);
        
        if (totalHits === 0) {
            finalText = levelData.endings.perfect;
            color = "#00ff88";
        } else {
            finalText = levelData.endings.normal;
            color = "#ffaa00";
        }
    }
    
    resScreen.querySelector('.stage-text').innerText = finalText;
    resScreen.querySelector('.stage-text').style.color = color;
    
    const titleEl = resScreen.querySelector('h2');
    if (status === 'fail') titleEl.innerText = "ПРОВАЛ";
    else if (totalHits === 0) titleEl.innerText = "ИДЕАЛЬНО!";
    else titleEl.innerText = "НОРМАЛЬНО";
    
    titleEl.style.color = color;
}
