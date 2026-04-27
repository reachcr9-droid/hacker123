const convas = document.querySelector("canvas");
const ctx = convas.getContext("2d");
convas.width = window.innerHeight;
convas.height = window.innerHeight;
const letters = "アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン"
const lettersArray = letters.split("");
const fontsize = 16;
const columns = Math.floor(convas.width / fontsize);
const drops = Array(columns).fill(0);
function draw() {
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0, 0, convas.width, convas.height);
    ctx.fillStyle = "rgb(26, 255, 0)";
    ctx.font = fontsize + "px monospace";
    for (let i = 0; i < drops.length; i++) {
        const text = lettersArray[Math.floor(Math.random() * lettersArray.length)];
        ctx.fillText(text, i * fontsize, drops[i] * fontsize);
        if (drops[i] * fontsize > convas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
    requestAnimationFrame(draw);
}
draw();
window.addEventListener("resize", function () {
    convas.width = window.innerWidth;
    convas.height = window.innerHeight;
});