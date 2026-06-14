const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

/* ==========================
   🌹 ROSAS
========================== */

const roses = [];

for(let i=0;i<7;i++){
    roses.push({
        x: canvas.width/2 - 180 + i*60,
        y: canvas.height/2 + 80,
        size: 15,
        growth: 0
    });
}

function drawRose(x,y,size,g){

    ctx.save();
    ctx.translate(x,y);

    for(let p=0;p<25;p++){

        ctx.rotate(Math.PI/12);

        ctx.strokeStyle="#ff1a1a";
        ctx.lineWidth=2;

        ctx.beginPath();

        ctx.ellipse(
            0,
            -g,
            size,
            size*2,
            0,
            0,
            Math.PI*2
        );

        ctx.stroke();
    }

    ctx.restore();
}

function drawStem(x,y){

    ctx.strokeStyle="#2ecc71";
    ctx.lineWidth=4;

    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x,y+220);
    ctx.stroke();
}

/* ==========================
   ❤️ CORAZONES FLOTANDO
========================== */

const hearts = [];

class Heart{

    constructor(){
        this.reset();
        this.y = Math.random() * canvas.height;
    }

    reset(){

        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 50;

        this.size = 10 + Math.random() * 20;
        this.speed = 1 + Math.random() * 2;
        this.swing = Math.random() * 2;
    }

    update(){

        this.y -= this.speed;
        this.x += Math.sin(this.y * 0.02) * this.swing;

        if(this.y < -50){
            this.reset();
        }
    }

    draw(){

        ctx.save();

        ctx.translate(this.x,this.y);
        ctx.scale(this.size/20,this.size/20);

        ctx.shadowColor = "#ff0044";
        ctx.shadowBlur = 15;

        ctx.fillStyle = "#ff0033";

        ctx.beginPath();

        ctx.moveTo(0,0);

        ctx.bezierCurveTo(
            -10,-10,
            -20,10,
            0,20
        );

        ctx.bezierCurveTo(
            20,10,
            10,-10,
            0,0
        );

        ctx.fill();

        ctx.restore();
    }
}

for(let i=0;i<40;i++){
    hearts.push(new Heart());
}

/* ==========================
   ANIMACIÓN
========================== */

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    /* Corazones detrás */
    hearts.forEach(heart=>{
        heart.update();
        heart.draw();
    });

    /* Rosas */
    roses.forEach(r=>{

        if(r.growth < 40){
            r.growth += 0.15;
        }

        drawStem(r.x,r.y);
        drawRose(r.x,r.y,r.size,r.growth);
    });

    requestAnimationFrame(animate);
}

animate();

/* ==========================
   RESPONSIVE
========================== */

window.addEventListener("resize",()=>{

    canvas.width = innerWidth;
    canvas.height = innerHeight;
});