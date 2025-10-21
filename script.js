// Ambil nama tamu dari URL
const params = new URLSearchParams(window.location.search);
const guest = params.get("to");
document.getElementById("guest-name").textContent = guest
  ? decodeURIComponent(guest)
  : "Tamu Undangan";

// Elemen penting
const openBtn = document.getElementById("open-btn");
const opening = document.getElementById("opening");
const content = document.getElementById("content");
const music = document.getElementById("bg-music");

// Tombol buka undangan
openBtn.addEventListener("click", () => {
  opening.style.opacity = "0";
  setTimeout(() => {
    opening.style.display = "none";
    content.style.display = "block";
    content.style.animation = "fadeUp 0.9s ease";
    music.play().catch(() => {});
    startFlowerAnimation();
  }, 700);
});

// Animasi bunga jatuh (more floral: petal shapes)
function startFlowerAnimation() {
  const canvas = document.getElementById("flowers");
  const ctx = canvas.getContext("2d");
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;

  const petals = [];
  const petalColors = ['rgba(245,201,200,0.9)','rgba(255,230,230,0.8)','rgba(210,245,225,0.9)'];

  function resetPetals() {
    petals.length = 0;
    for (let i = 0; i < 28; i++) {
      petals.push({
        x: Math.random()*w,
        y: Math.random()*h - h,
        r: 8 + Math.random()*18,
        s: 0.6 + Math.random()*1.8,
        rot: Math.random()*Math.PI*2,
        color: petalColors[Math.floor(Math.random()*petalColors.length)],
      });
    }
  }
  resetPetals();

  function drawPetal(x,y,r,rot,color){
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.bezierCurveTo(r*0.5,-r*0.6, r*0.9,-r*0.1, 0,r);
    ctx.bezierCurveTo(-r*0.9,-r*0.1, -r*0.5,-r*0.6, 0,0);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function draw(){
    ctx.clearRect(0,0,w,h);
    for (let p of petals){
      drawPetal(p.x,p.y,p.r,p.rot,p.color);
      p.y += p.s;
      p.x += Math.sin(p.y/40) * 0.9;
      p.rot += 0.01 * p.s;
      if (p.y > h + 20){
        p.y = -30 - Math.random()*200;
        p.x = Math.random()*w;
      }
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    resetPetals();
  });

  draw();
}
