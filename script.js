/* Background Universe/Constellation Effect */
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
let w, h;
function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
resize();
window.addEventListener("resize", resize);

const nodes = [], COUNT = 80, DIST = 130;
for (let i = 0; i < COUNT; i++) {
    nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 1
    });
}

function draw() {
    ctx.clearRect(0, 0, w, h);
    nodes.forEach((n, i) => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "#ffd700";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j], dx = n.x - m.x, dy = n.y - m.y, d = Math.sqrt(dx * dx + dy * dy);
            if (d < DIST) {
                ctx.strokeStyle = `rgba(0, 255, 204, ${1 - d / DIST})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
            }
        }
    });
    requestAnimationFrame(draw);
}
draw();

/* Typewriter Effect for Mohammad Shahid */
const nameEl = document.getElementById("name");
const textToType = "Mohammad Shahid";
let idx = 0;

function type() {
    if (idx < textToType.length) {
        nameEl.textContent += textToType.charAt(idx);
        idx++;
        setTimeout(type, 150);
    }
}

/* Modal and Reveal Logic */
const modal = document.getElementById("entryModal");
document.getElementById("enterBtn").addEventListener("click", () => {
    modal.style.transition = "opacity 0.8s";
    modal.style.opacity = "0";
    setTimeout(() => {
        modal.style.display = "none";
        type();
    }, 800);
});

window.addEventListener("scroll", () => {
    document.querySelectorAll(".reveal").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 50) {
            el.classList.add("active");
        }
    });
});