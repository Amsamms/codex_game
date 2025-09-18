const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let keys = {};
document.addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; checkCheat(e.key); });
document.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
canvas.addEventListener('click', shoot);

let player = { x: canvas.width/2, y: canvas.height/2, angle: 0, speed: 3, health: 100, god: false };
let bullets = [];
let enemies = [];
let killCount = 0;
let weapon = 1; //1 pistol,2 shotgun,3 rapid
let cheatBuffer = '';
let cheatMsgTimer = 0;

function checkCheat(key) {
    cheatBuffer += key.toLowerCase();
    if (cheatBuffer.endsWith('amsamms')) {
        player.god = true;
        document.getElementById('message').textContent = 'God mode activated!';
        cheatMsgTimer = 120;
    }
    if (cheatBuffer.length > 10) cheatBuffer = cheatBuffer.slice(-10);
}

function shoot() {
    const numBullets = weapon === 2 ? 5 : 1;
    const spread = weapon === 2 ? 0.2 : 0;
    for (let i=0;i<numBullets;i++) {
        const angle = player.angle + (Math.random()-0.5)*spread;
        bullets.push({ x: player.x, y: player.y, angle, speed: 8 });
    }
}

document.addEventListener('keypress', e => {
    if (e.key === '1') weapon = 1;
    if (e.key === '2') weapon = 2;
    if (e.key === '3') weapon = 3;
});

function spawnEnemy() {
    const edge = Math.floor(Math.random()*4);
    let x,y;
    if (edge === 0) { x = 0; y = Math.random()*canvas.height; }
    if (edge === 1) { x = canvas.width; y = Math.random()*canvas.height; }
    if (edge === 2) { x = Math.random()*canvas.width; y = 0; }
    if (edge === 3) { x = Math.random()*canvas.width; y = canvas.height; }
    enemies.push({x,y, speed: 1+Math.random()*1.5});
}
setInterval(spawnEnemy, 1000);

function update() {
    if (keys['w']) player.y -= player.speed;
    if (keys['s']) player.y += player.speed;
    if (keys['a']) player.x -= player.speed;
    if (keys['d']) player.x += player.speed;

    player.angle = Math.atan2(mouse.y - player.y, mouse.x - player.x);

    bullets.forEach(b => {
        b.x += Math.cos(b.angle)*b.speed;
        b.y += Math.sin(b.angle)*b.speed;
    });
    bullets = bullets.filter(b => b.x>0 && b.x<canvas.width && b.y>0 && b.y<canvas.height);

    enemies.forEach(e => {
        const angle = Math.atan2(player.y - e.y, player.x - e.x);
        e.x += Math.cos(angle)*e.speed;
        e.y += Math.sin(angle)*e.speed;
        bullets.forEach(b => {
            if (Math.hypot(b.x - e.x, b.y - e.y) < 10) {
                e.dead = true;
                b.dead = true;
                killCount++;
            }
        });
        if (!player.god && Math.hypot(player.x - e.x, player.y - e.y) < 15) {
            player.health -= 1;
            if (player.health <=0) player.health=0;
        }
    });
    bullets = bullets.filter(b => !b.dead);
    enemies = enemies.filter(e => !e.dead);

    document.getElementById('healthBar').style.width = player.god ? '100%' : `${player.health}%`;
    document.getElementById('killCount').textContent = `Kills: ${killCount}`;
    if (cheatMsgTimer > 0) {
        cheatMsgTimer--;
        if (cheatMsgTimer === 0) document.getElementById('message').textContent = '';
    }
}

const mouse = {x:0,y:0};
canvas.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = 'green';
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.rotate(player.angle);
    ctx.beginPath();
    ctx.moveTo(15, 0);
    ctx.lineTo(-10, -7);
    ctx.lineTo(-10, 7);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = 'red';
    enemies.forEach(e => {
        ctx.beginPath();
        ctx.arc(e.x, e.y, 10, 0, Math.PI*2);
        ctx.fill();
    });

    ctx.fillStyle = 'yellow';
    bullets.forEach(b => {
        ctx.beginPath();
        ctx.arc(b.x, b.y, 3, 0, Math.PI*2);
        ctx.fill();
    });

    // crosshair
    ctx.strokeStyle = 'white';
    ctx.beginPath();
    ctx.moveTo(mouse.x - 10, mouse.y);
    ctx.lineTo(mouse.x + 10, mouse.y);
    ctx.moveTo(mouse.x, mouse.y - 10);
    ctx.lineTo(mouse.x, mouse.y + 10);
    ctx.stroke();
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
