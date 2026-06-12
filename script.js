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

let result = "";

function setup(){

    createCanvas(windowWidth,windowHeight);

    textAlign(CENTER,CENTER);
}

function draw(){

    if(!started) return;

    background(240);

    push();

    translate(width/2,height/2);

    rotate(wheelAngle);

    let angleStep = TWO_PI/prizes.length;

    for(let i=0;i<prizes.length;i++){

        fill(
            random(100,255),
            random(100,255),
            random(100,255)
        );

        arc(
            0,
            0,
            400,
            400,
            i*angleStep,
            (i+1)*angleStep
        );

        push();

        rotate(i*angleStep+angleStep/2);

        fill(0);
        textSize(18);

        text(
            prizes[i],
            120,
            0
        );

        pop();
    }

    pop();

    fill("red");

    triangle(
        width/2-15,
        height/2-240,
        width/2+15,
        height/2-240,
        width/2,
        height/2-200
    );

    drawButton();

    fill(0);
    textSize(32);

    text(
        result,
        width/2,
        height-80
    );

    if(spinning){

        wheelAngle += speed;

        speed *= 0.985;

        if(speed < 0.01){

            spinning = false;

            calculatePrize();
        }
    }
}

function drawButton(){

    fill(50,200,100);

    rect(
        width/2-70,
        height-180,
        140,
        60,
        10
    );

    fill(255);

    textSize(24);

    text(
        "SPIN",
        width/2,
        height-150
    );
}

function mousePressed(){

    if(!started) return;

    if(
        mouseX > width/2-70 &&
        mouseX < width/2+70 &&
        mouseY > height-180 &&
        mouseY < height-120
    ){

        if(!spinning){

            result = "";

            speed = random(0.3,0.5);

            spinning = true;
        }
    }
}

function calculatePrize(){

    let angleStep = TWO_PI/prizes.length;

    let finalAngle =
        (TWO_PI - (wheelAngle % TWO_PI)) % TWO_PI;

    let index =
        floor(finalAngle / angleStep);

    result =
        "🎉 恭喜抽中：" +
        prizes[index];
}

function startGame(){

    document
    .getElementById("landing")
    .style.display="none";

    started=true;
}

function windowResized(){

    resizeCanvas(
        windowWidth,
        windowHeight
    );
}