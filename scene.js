const canvas = document.querySelector("#stage");
const ctx = canvas.getContext("2d");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let width = 0;
let height = 0;
let pointerX = 0;
let pointerY = 0;
let charge = 0;
let scrollMix = 0;

const particles = Array.from({ length: 160 }, (_, i) => ({
  angle: Math.random() * Math.PI * 2,
  radius: 2.4 + Math.random() * 3.6,
  y: (Math.random() - 0.5) * 3.2,
  speed: 0.002 + Math.random() * 0.006,
  size: Math.random() * 1.8 + 0.4
}));

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function rotate(x, y, z, yaw, pitch) {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);
  const y1 = y * cosP - z1 * sinP;
  const z2 = y * sinP + z1 * cosP;
  return [x1, y1, z2];
}

function project(x, y, z) {
  const depth = 5.4 + z;
  const scale = Math.min(width, height) * 0.3 / depth;
  return [
    width * 0.66 + x * scale,
    height * 0.48 + y * scale
  ];
}

function strokeRing(yaw, pitch, tilt, radius, color, widthPx) {
  ctx.beginPath();
  for (let i = 0; i <= 140; i += 1) {
    const a = (i / 140) * Math.PI * 2;
    let x = Math.cos(a) * radius;
    let y = Math.sin(a) * radius * Math.cos(tilt);
    let z = Math.sin(a) * radius * Math.sin(tilt);
    [x, y, z] = rotate(x, y, z, yaw, pitch);
    const [sx, sy] = project(x, y, z);
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = widthPx;
  ctx.shadowColor = color;
  ctx.shadowBlur = 18;
  ctx.stroke();
}

function frame(time) {
  const t = time * 0.001;
  charge *= 0.96;
  ctx.clearRect(0, 0, width, height);

  const yaw = t * (0.35 + charge * 1.4) + pointerX * 0.9 + scrollMix * 1.2;
  const pitch = Math.sin(t * 0.45) * 0.25 + pointerY * 0.5;

  const glow = ctx.createRadialGradient(width * 0.72, height * 0.46, 10, width * 0.72, height * 0.46, Math.min(width, height) * 0.42);
  glow.addColorStop(0, `rgba(255, 122, 60, ${0.16 + charge * 0.2})`);
  glow.addColorStop(0.45, "rgba(40, 120, 255, 0.08)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  particles.forEach((particle, index) => {
    particle.angle += particle.speed * (1 + charge * 3);
    const magnet = 1 + pointerX * 0.25;
    let x = Math.cos(particle.angle) * particle.radius * magnet;
    let y = particle.y + Math.sin(t + index) * 0.08 + pointerY * 0.4;
    let z = Math.sin(particle.angle) * particle.radius * 0.72;
    [x, y, z] = rotate(x, y, z, yaw * 0.4, pitch * 0.3);
    const [sx, sy] = project(x, y, z);
    ctx.shadowBlur = 12;
    ctx.fillStyle = index % 4 === 0 ? "#8fd7ff" : "#ffb089";
    ctx.shadowColor = ctx.fillStyle;
    ctx.beginPath();
    ctx.arc(sx, sy, particle.size, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.lineJoin = "round";
  strokeRing(yaw, pitch, 1.15, 1.55 + charge * 0.18, "rgba(243, 215, 191, 0.95)", 2.2);
  strokeRing(yaw + 1.1, pitch + 0.4, 1.9, 1.85, "rgba(143, 215, 255, 0.8)", 1.6);
  strokeRing(yaw + 2.2, pitch - 0.5, 0.7, 2.15, "rgba(227, 154, 98, 0.75)", 1.4);
  strokeRing(-yaw * 1.3, pitch + 0.8, 2.4, 0.72, "rgba(255, 244, 230, 0.9)", 1.5);

  for (let i = 0; i < 5; i += 1) {
    const slash = rotate(-2.2 + i * 0.85, Math.sin(t + i) * 1.4, -0.4, yaw * 0.2, -0.6);
    const start = project(slash[0], slash[1] - 1.6, slash[2]);
    const end = project(slash[0] + 0.15, slash[1] + 1.6, slash[2]);
    ctx.strokeStyle = "rgba(255, 236, 214, 0.18)";
    ctx.lineWidth = 2;
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.moveTo(start[0], start[1]);
    ctx.lineTo(end[0], end[1]);
    ctx.stroke();
  }

  if (!reduce) requestAnimationFrame(frame);
}

window.addEventListener("pointermove", (event) => {
  pointerX = event.clientX / window.innerWidth - 0.5;
  pointerY = event.clientY / window.innerHeight - 0.5;
});

window.addEventListener("pointerdown", (event) => {
  if (event.target.closest("a, button, input, textarea")) return;
  charge = 1;
});

window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollMix = max > 0 ? window.scrollY / max : 0;
}, { passive: true });

window.addEventListener("resize", resize);

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    if (reduce) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

resize();
requestAnimationFrame(frame);
