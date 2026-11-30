import { endLevel } from './state.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const livesEl = document.getElementById('livesDisplay');
const timerEl = document.getElementById('gameplayTimer');

const COLS = 7, ROWS = 14;
let cellSize = 50, playerCol = 3;
const playerRow = ROWS - 1;
let enemies = [], tiles = [], score = 0;
let isRunning = false, frame = 0;
const spawnEvery = 40, baseSpeed = 0.08, baseFloorSpeed = 1.4;
let nextRowIndex = -10;
let gameplayTimeLeft = 0;
let gameSpeedMultiplier = 1.0;
let timerId = null;

let lives = 3;
let invulnerableTimer = 0;

function initTiles() {
    tiles = [];
    nextRowIndex = -20;
    const tileScale = 4;
    for (let i = 0; i < (ROWS + 8) * tileScale; i++) {
        const rowIndex = nextRowIndex + i;
        for (let c = 0; c < COLS * tileScale; c++) {
            tiles.push({
                col: c / tileScale, row: rowIndex / tileScale,
                dark: ((c + rowIndex) % 2) === 0
            });
        }
    }
}

function resize() {
    const maxW = Math.min(window.innerWidth - 20, 420);
    const maxH = Math.min(window.innerHeight - 100, 700);
    cellSize = Math.floor(Math.min(maxW / COLS, maxH / ROWS));
    canvas.width = COLS * cellSize;
    canvas.height = ROWS * cellSize;
    initTiles();
}
resize();
window.addEventListener('resize', resize);

function updateUI() {
    if (livesEl) livesEl.innerText = '❤️'.repeat(lives) + '🖤'.repeat(3 - lives);
    if (timerEl) {
        let totalSec = Math.ceil(gameplayTimeLeft / 1000);
        let m = Math.floor(totalSec / 60).toString().padStart(2, '0');
        let s = (totalSec % 60).toString().padStart(2, '0');
        timerEl.innerText = `${m}:${s}`;
    }
}

function spawnEnemy() {
    enemies.push({
        col: Math.floor(Math.random() * COLS), row: 0,
        speed: Math.random() < 0.25 ? baseSpeed * 1.6 : baseSpeed
    });
}

export function startGameplay(duration, speed) {
    isRunning = true;
    gameSpeedMultiplier = speed;
    gameplayTimeLeft = duration;
    lives = 3;
    invulnerableTimer = 0;
    enemies = []; score = 0;
    if (scoreEl) scoreEl.textContent = '0';
    playerCol = Math.floor(COLS / 2);
    frame = 0;
    initTiles();
    updateUI();

    if (timerId) clearInterval(timerId);
    timerId = setInterval(() => {
        if (!isRunning) return;
        gameplayTimeLeft -= 100;
        updateUI();
        if (gameplayTimeLeft <= 0) {
            clearInterval(timerId);
            isRunning = false;
            endLevel(true); // Успели добежать!
        }
    }, 100);
}

export function updateGame() {
    if (!isRunning) return;
    frame++;
    if (invulnerableTimer > 0) invulnerableTimer--;

    const currentFloorSpeed = baseFloorSpeed * gameSpeedMultiplier;
    for (let t of tiles) t.row += currentFloorSpeed / cellSize;
    tiles = tiles.filter(t => t.row < ROWS + 6);

    let minRow = Infinity;
    for (let t of tiles) if (t.row < minRow) minRow = t.row;

    const tileScale = 4;
    while (minRow > -4) {
        nextRowIndex--;
        const newRow = minRow - (1 / tileScale);
        for (let c = 0; c < COLS * tileScale; c++) {
            tiles.push({ col: c / tileScale, row: newRow, dark: ((c + nextRowIndex) % 2) === 0 });
        }
        minRow = newRow;
    }

    if (frame % spawnEvery === 0) spawnEnemy();
    for (let e of enemies) e.row += e.speed * gameSpeedMultiplier;
    enemies = enemies.filter(e => {
        if (e.row > ROWS) { score++; if (scoreEl) scoreEl.textContent = score; return false; }
        return true;
    });

    for (let e of enemies) {
        if (invulnerableTimer <= 0 && Math.abs(e.col - playerCol) < 0.1 && Math.abs(e.row - playerRow) < 0.9) {
            lives--;
            invulnerableTimer = 90;
            if (window.Telegram?.WebApp) window.Telegram.WebApp.HapticFeedback.notificationOccurred('error');
            updateUI();

            if (lives <= 0) {
                isRunning = false;
                clearInterval(timerId);
                endLevel('fail');
                return;
            }
        }
    }
}

export function drawGame() {
    if (!isRunning) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const tileScale = 4;
    const smallTile = cellSize / tileScale;
    
    for (let t of tiles) {
        ctx.fillStyle = t.dark ? '#f5e6d3' : '#ffffff';
        ctx.fillRect(t.col * cellSize, t.row * cellSize, smallTile - 0.5, smallTile - 0.5);
    }
    
    const px = playerCol * cellSize + cellSize / 2;
    const py = playerRow * cellSize + cellSize / 2;
    
    if (invulnerableTimer <= 0 || Math.floor(frame / 5) % 2 === 0) {
        const playerScale = 1 + Math.sin(Date.now() / 150) * 0.06;
        ctx.font = `${cellSize * 0.7 * playerScale}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🚶', px, py);
    }

    const people = ['🧑','👨','👩','🧑‍🦱','👨‍🦰','👩‍🦰','🧑‍🦳','👴','👵'];
    for (let e of enemies) {
        const stepScale = 1 + Math.sin((Date.now() / 180) + e.col * 2) * 0.08;
        ctx.font = `${cellSize * 0.65 * stepScale}px Arial`;
        ctx.fillText(people[e.col % people.length], e.col * cellSize + cellSize / 2, e.row * cellSize + cellSize / 2);
    }
}

export function moveLeft() { if (isRunning && playerCol > 0) { playerCol--; if (window.Telegram?.WebApp) window.Telegram.WebApp.HapticFeedback.impactOccurred('light'); } }
export function moveRight() { if (isRunning && playerCol < COLS - 1) { playerCol++; if (window.Telegram?.WebApp) window.Telegram.WebApp.HapticFeedback.impactOccurred('light'); } }
