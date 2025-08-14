
const canvas = document.getElementById('cryptoAnimation');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = 300;
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.font = '30px Arial';
    ctx.fillText('🚀 Bitcoin to the Moon!', 50, 150);
}
setInterval(draw, 1000);
