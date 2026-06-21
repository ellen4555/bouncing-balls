const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const count = document.getElementById("count");

let balls = [];
let paused = false;

function random(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

class Ball {
  constructor(x, y, velX, velY, color, size) {
    this.x = x;
    this.y = y;
    this.velX = velX;
    this.velY = velY;
    this.color = color;
    this.size = size;
  }

  draw() {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 20;
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  update() {
    if (this.x + this.size >= canvas.width || this.x - this.size <= 0) {
      this.velX = -this.velX;
    }

    if (this.y + this.size >= canvas.height || this.y - this.size <= 0) {
      this.velY = -this.velY;
    }

    this.x += this.velX;
    this.y += this.velY;
  }
}

function createBall(x, y) {
  const ball = new Ball(
    x,
    y,
    random(-7, 8) || 3,
    random(-7, 8) || 3,
    `hsl(${random(0, 360)},100%,60%)`,
    random(10, 30)
  );

  balls.push(ball);
  count.textContent = balls.length;
}

// Create initial balls
for (let i = 0; i < 20; i++) {
  createBall(
    random(30, canvas.width - 30),
    random(30, canvas.height - 30)
  );
}

// Click to add a ball
canvas.addEventListener("click", (e) => {
  createBall(e.clientX, e.clientY);
});

// Spacebar to pause/resume
window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    paused = !paused;
  }
});

// Animation loop
function loop() {
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  balls.forEach((ball) => {
    ball.draw();

    if (!paused) {
      ball.update();

      if (Math.abs(ball.velX) < 10) {
        ball.velX *= 1.0003;
        ball.velY *= 1.0003;
      }
    }
  });

  requestAnimationFrame(loop);
}

loop();

// Resize canvas
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});