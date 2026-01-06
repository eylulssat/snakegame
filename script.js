// 1. DOM Elemanlarını Tanımla
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const rulesOverlay = document.getElementById("rulesOverlay"); // Yeni
const rulesBtn = document.getElementById("rulesBtn");         // Yeni
const startOverlay = document.getElementById("startOverlay");
const startBtn = document.getElementById("startBtn");

let gameRunning = false; 

rulesBtn.addEventListener("click", () => {
    rulesOverlay.style.display = "none";
    startOverlay.style.display = "flex";
});

// Zaten kodunda olan startBtn dinleyicisi de oyunu başlatır
startBtn.addEventListener("click", () => {
    startOverlay.style.display = "none";
    gameRunning = true;
});

// --- Mevcut Oyun Mantığın Devam Ediyor ---

const box = 20;
let highScore = localStorage.getItem("snakeHighScore") || 0;
document.getElementById("highScore").innerHTML = highScore;

let gameSpeed = 150; 
let score = 0;
let snake = [];
snake[0] = { x: 9 * box, y: 10 * box };

let food = {
    x: Math.floor(Math.random() * 19 + 1) * box,
    y: Math.floor(Math.random() * 19 + 1) * box
};

let d; 

document.addEventListener("keydown", direction);

function direction(event) {
    let key = event.keyCode;
    if(key == 37 && d != "RIGHT") d = "LEFT";
    else if(key == 38 && d != "DOWN") d = "UP";
    else if(key == 39 && d != "LEFT") d = "RIGHT";
    else if(key == 40 && d != "UP") d = "DOWN";
}

function collision(head, array) {
    for(let i = 0; i < array.length; i++) {
        if(head.x == array[i].x && head.y == array[i].y) return true;
    }
    return false;
}

function draw() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for(let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i == 0) ? "#00ff88" : "#00cc6a";
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#00ff88";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.shadowBlur = 0; 
    }

    ctx.fillStyle = "#ff3366";
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#ff3366";
    ctx.fillRect(food.x, food.y, box, box);
    ctx.shadowBlur = 0;

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if( d == "LEFT") snakeX -= box;
    if( d == "UP") snakeY -= box;
    if( d == "RIGHT") snakeX += box;
    if( d == "DOWN") snakeY += box;

    let newHead = { x: snakeX, y: snakeY };

    if(snakeX == food.x && snakeY == food.y) {
        updateBackground();
        triggerFlashEffect();
        score++;
        document.getElementById("currentScore").innerHTML = score;
        
        if (gameSpeed > 50) {
            gameSpeed -= 5;
        }

        food = {
            x: Math.floor(Math.random() * 19 + 1) * box,
            y: Math.floor(Math.random() * 19 + 1) * box
        };
    } else {
        if(d) snake.pop(); 
    }

    if(d) { 
        if(snakeX < 0 || snakeX >= canvas.width || snakeY < 0 || snakeY >= canvas.height || collision(newHead, snake)) {
           if (score > highScore) {
                localStorage.setItem("snakeHighScore", score);
            }
            alert("Oyun Bitti! Skorun: " + score);
            location.reload();
            return;
        }
        snake.unshift(newHead);
    }
}

function updateBackground() {
    const hue = Math.floor(Math.random() * 360);
    document.body.style.backgroundColor = `hsl(${hue}, 30%, 5%)`;
}

function triggerFlashEffect() {
    canvas.classList.add("canvas-flash");
    setTimeout(() => {
        canvas.classList.remove("canvas-flash");
    }, 200);
}

function main() {
    setTimeout(function onTick() {
        if (gameRunning) {
            draw();
        }
        main();
    }, gameSpeed);
}

main();