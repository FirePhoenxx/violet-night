/* 🎬 SCENE LOGIC */
const scenes = document.querySelectorAll(".scene");
let current = 0;

document.getElementById("enterBtn").onclick = () => {
    scenes[current].classList.remove("active");
    current++;
    scenes[current].classList.add("active");

    setTimeout(() => {
        scenes[current].classList.remove("active");
        current++;
        scenes[current].classList.add("active");
        startFireworks();
    }, 3000);
};

/* ❄️ SNOW */
const snow = document.getElementById("snow");
const sctx = snow.getContext("2d");

function resizeSnow() {
    snow.width = innerWidth;
    snow.height = innerHeight;
}
resizeSnow();
addEventListener("resize", resizeSnow);

let flakes = Array.from({ length: 120 }, () => ({
    x: Math.random() * snow.width,
    y: Math.random() * snow.height,
    r: Math.random() * 2 + 1,
    s: Math.random() + 0.5
}));

function drawSnow() {
    sctx.clearRect(0,0,snow.width,snow.height);
    sctx.fillStyle = "rgba(255,255,255,0.7)";
    flakes.forEach(f => {
        sctx.beginPath();
        sctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        sctx.fill();
        f.y += f.s;
        if (f.y > snow.height) f.y = -5;
    });
    requestAnimationFrame(drawSnow);
}
drawSnow();

/* 💜 FIREWORKS */
const fw = document.getElementById("fireworks");
const fctx = fw.getContext("2d");
fw.width = innerWidth;
fw.height = innerHeight;

let particles = [];

function createFirework(x, y) {
    for (let i = 0; i < 28; i++) {
        particles.push({
            x, y,
            angle: Math.random() * Math.PI * 2,
            speed: Math.random() * 3 + 1,
            life: 80,
            alpha: 1
        });
    }
}

function drawHeart(x, y, a) {
    fctx.save();
    fctx.translate(x, y);
    fctx.scale(0.6, 0.6);
    fctx.beginPath();
    fctx.moveTo(0, 3);
    fctx.bezierCurveTo(-5, -3, -10, 3, 0, 10);
    fctx.bezierCurveTo(10, 3, 5, -3, 0, 3);
    fctx.fillStyle = `rgba(182,140,255,${a})`;
    fctx.fill();
    fctx.restore();
}

function animateFireworks() {
    fctx.clearRect(0,0,fw.width,fw.height);
    particles.forEach((p,i) => {
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;
        p.life--;
        p.alpha -= 0.012;
        drawHeart(p.x, p.y, p.alpha);
        if (p.life <= 0) particles.splice(i,1);
    });
    requestAnimationFrame(animateFireworks);
}

function startFireworks() {
    animateFireworks();
    setInterval(() => {
        createFirework(
            Math.random() * fw.width,
            Math.random() * fw.height * 0.6
        );
    }, 1300);
}

/* 💛 SUBTLE HEART MINI EFFECT */
const heart = document.getElementById("secretHeart");
const msg = document.getElementById("secretMessage");

heart.onclick = () => {
    msg.classList.toggle("show");

    for (let i = 0; i < 6; i++) {
        createFirework(
            fw.width - 60 + Math.random() * 20,
            fw.height - 60 + Math.random() * 20
        );
    }
};
