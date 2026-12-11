(function () {
  "use strict";

  const DENSITY = 10;
  const STAR_CHANCE = 0.15;
  const MAX = 400;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483647";
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    console.error("Could not create the sparkle cursor canvas context.");
    return;
  }
  document.body.appendChild(canvas);

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize, { passive: true });
  resize();

  const colors = ["#FFFFFF", "#FFE3D3", "#E8B49A", "#C98A6B"];
  const particles = [];
  let last = null;
  let running = false;
  let previousTime = 0;
  const rand = (min, max) => min + Math.random() * (max - min);

  function spawn(x, y, overLocket) {
    if (particles.length >= MAX) particles.shift();
    const star = Math.random() < (overLocket ? 0.55 : STAR_CHANCE);
    particles.push({
      x: x + rand(-14, 14),
      y: y + rand(-14, 14),
      vx: rand(-20, 20),
      vy: rand(-10, 35),
      size: star ? rand(7, 15) : rand(0.8, 2.4),
      color: star ? colors[0] : colors[Math.floor(Math.random() * colors.length)],
      age: 0,
      life: rand(0.6, 1.4),
      star,
      phase: rand(0, 6.28)
    });
  }

  function drawStar(radius) {
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const angle = i * Math.PI / 8;
      const length = i % 2 ? radius * 0.12 : (i % 4 ? radius * 0.5 : radius);
      ctx.lineTo(Math.cos(angle) * length, Math.sin(angle) * length);
    }
    ctx.closePath();
    ctx.fill();
  }

  function frame(now) {
    const delta = Math.min((now - previousTime) / 1000, 0.05);
    previousTime = now;
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

    for (let i = particles.length - 1; i >= 0; i--) {
      const particle = particles[i];
      particle.age += delta;
      if (particle.age >= particle.life) {
        particles.splice(i, 1);
        continue;
      }

      particle.x += particle.vx * delta;
      particle.y += particle.vy * delta;
      const fade = 1 - particle.age / particle.life;
      const twinkle = 0.65 + 0.35 * Math.sin(particle.age * 18 + particle.phase);

      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.globalAlpha = fade * twinkle;
      ctx.fillStyle = particle.color;
      ctx.shadowColor = "#8A4A35";
      ctx.shadowBlur = particle.star ? 8 : 3;
      if (particle.star) {
        ctx.rotate(0.2);
        drawStar(particle.size * (0.6 + 0.4 * twinkle));
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, particle.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    running = particles.length > 0;
    if (running) window.requestAnimationFrame(frame);
  }

  function start() {
    if (running) return;
    running = true;
    previousTime = performance.now();
    window.requestAnimationFrame(frame);
  }

  window.addEventListener("pointermove", function (event) {
    const x = event.clientX;
    const y = event.clientY;
    if (!last) {
      last = { x: x, y: y };
      return;
    }

    const distance = Math.hypot(x - last.x, y - last.y);
    if (distance < DENSITY) return;
    const count = Math.min(Math.floor(distance / DENSITY), 20);
    const overLocket = event.target.closest(".hero-locket, .locket") !== null;
    for (let i = 1; i <= count; i++) {
      const progress = i / count;
      spawn(last.x + (x - last.x) * progress, last.y + (y - last.y) * progress, overLocket);
    }
    last = { x: x, y: y };
    start();
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", function () {
    last = null;
  });
})();
