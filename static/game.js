const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let paddle = { x: 150, y: 580, width: 100, height: 10 };
let ball = { x: Math.random() * 400, y: 0, radius: 10, speed: 3 };
let score = 0;

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") paddle.x -= 20;
    if (e.key === "ArrowRight") paddle.x += 20;
});

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw paddle
    ctx.fillStyle = "blue";
    ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);

    // Draw ball
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "red";
    ctx.fill();
    ctx.closePath();

    // Move ball
    ball.y += ball.speed;

    // Collision
    if (
        ball.y + ball.radius >= paddle.y &&
        ball.x >= paddle.x &&
        ball.x <= paddle.x + paddle.width
    ) {
        score++;
        ball.y = 0;
        ball.x = Math.random() * 400;
    }

    // Missed
    if (ball.y > canvas.height) {
        alert("Game Over! Score: " + score);
        score = 0;
        ball.y = 0;
        ball.x = Math.random() * 400;
    }

    // Score
    ctx.fillStyle = "black";
    ctx.fillText("Score: " + score, 10, 20);

    requestAnimationFrame(draw);
}

draw();
