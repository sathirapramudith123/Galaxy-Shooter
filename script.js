const game = document.getElementById("game");
const ship = document.getElementById("ship");
const scoreEl = document.getElementById("score");

let bullets = [];
let enemies = [];
let score = 0;

let shipX = window.innerWidth / 2 - 25;
const shipSpeed = 15;

document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft" || e.key === "a") {
    shipX -= shipSpeed;
  }
  if (e.key === "ArrowRight" || e.key === "d") {
    shipX += shipSpeed;
  }
  if (e.key === " " || e.key === "ArrowUp") {
    shoot();
  }
  ship.style.left = `${shipX}px`;
});

function shoot() {
  const bullet = document.createElement("div");
  bullet.classList.add("bullet");
  bullet.style.left = `${shipX + 22}px`;
  bullet.style.bottom = `70px`;
  game.appendChild(bullet);
  bullets.push(bullet);
}

function spawnEnemy() {
  const enemy = document.createElement("div");
  enemy.classList.add("enemy");
  enemy.style.left = `${Math.random() * (window.innerWidth - 40)}px`;
  enemy.style.top = `-40px`;
  game.appendChild(enemy);
  enemies.push(enemy);
}

function update() {
  // Move bullets
  bullets.forEach((bullet, index) => {
    bullet.style.bottom = `${bullet.offsetTop + 10}px`;

    // Remove bullet if out of screen
    if (bullet.offsetTop < 0) {
      bullet.remove();
      bullets.splice(index, 1);
    }
  });

  // Move enemies
  enemies.forEach((enemy, index) => {
    enemy.style.top = `${enemy.offsetTop + 3}px`;

    // Check for collision
    bullets.forEach((bullet, bIndex) => {
      const bRect = bullet.getBoundingClientRect();
      const eRect = enemy.getBoundingClientRect();

      if (
        bRect.left < eRect.right &&
        bRect.right > eRect.left &&
        bRect.top < eRect.bottom &&
        bRect.bottom > eRect.top
      ) {
        // Collision detected
        bullet.remove();
        enemy.remove();
        bullets.splice(bIndex, 1);
        enemies.splice(index, 1);
        score++;
        scoreEl.innerText = `Score: ${score}`;
      }
    });

    // Remove enemy if out of screen
    if (enemy.offsetTop > window.innerHeight) {
      enemy.remove();
      enemies.splice(index, 1);
    }
  });

  requestAnimationFrame(update);
}

setInterval(spawnEnemy, 1000);
update();
