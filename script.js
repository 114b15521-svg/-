let started = false;

let wheelAngle = 0;
let spinning = false;
let speed = 0;

let prizes = [
    "🍔 漢堡",
    "🍟 薯條",
    "🥤 可樂",
    "🍕 披薩",
    "🍩 甜甜圈",
    "🍰 蛋糕",
    "🎁 神秘禮物",
    "💰 100元"
];

let colors = [
    "#ff6b6b", "#feca57", "#48dbfb", "#1dd1a1",
    "#5f27cd", "#ff9ff3", "#54a0ff", "#00d2d3"
];

let result = "";

function setup() {
    createCanvas(windowWidth, windowHeight);
    textAlign(CENTER, CENTER);
}

function draw() {

    if (!started) return;

    background(240);

    let angleStep = TWO_PI / prizes.length;

    // 🎡 畫轉盤
    push();
    translate(width / 2, height / 2);
    rotate(wheelAngle);

    for (let i = 0; i < prizes.length; i++) {

        fill(colors[i]);
        stroke(255);

        arc(
            0, 0,
            400, 400,
            i * angleStep,
            (i + 1) * angleStep
        );

        // 文字
        push();
        rotate(i * angleStep + angleStep / 2);
        noStroke();
        fill(0);
        textSize(16);
        text(prizes[i], 120, 0);
        pop();
    }

    pop();

    // 📍 指針（固定在上方）
    fill("red");
    noStroke();
    triangle(
        width / 2 - 15,
        height / 2 - 240,
        width / 2 + 15,
        height / 2 - 240,
        width / 2,
        height / 2 - 200
    );

    drawButton();

    // 顯示結果
    fill(0);
    textSize(28);
    text(result, width / 2, height - 80);

    // 🎡 慢慢停止
    if (spinning) {

        wheelAngle += speed;
        speed *= 0.98;

        if (speed < 0.002) {
            spinning = false;
            speed = 0;
            calculatePrize();
        }
    }
}

// 🎮 按鈕
function drawButton() {

    fill(50, 200, 100);
    rect(width / 2 - 70, height - 180, 140, 60, 10);

    fill(255);
    textSize(22);
    text("SPIN", width / 2, height - 150);
}

// 🖱️ 點擊按鈕
function mousePressed() {

    if (!started) return;

    if (
        mouseX > width / 2 - 70 &&
        mouseX < width / 2 + 70 &&
        mouseY > height - 180 &&
        mouseY < height - 120
    ) {

        if (!spinning) {
            result = "";
            speed = random(0.3, 0.45);
            spinning = true;
        }
    }
}

// 🎯 正確對準指針版本（重點）
function calculatePrize() {

    let angleStep = TWO_PI / prizes.length;

    let pointerAngle = -HALF_PI;

    let a = (wheelAngle % TWO_PI);

    let adjusted = (TWO_PI + pointerAngle - a + angleStep / 2) % TWO_PI;

    let index = floor(adjusted / angleStep);

    result = "🎉 恭喜抽中：" + prizes[index];
}

// 🚀 開始遊戲
function startGame() {
    document.getElementById("landing").style.display = "none";
    started = true;
}

// 📱 resize
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}