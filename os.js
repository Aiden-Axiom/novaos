const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");

function render() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "blue";
    ctx.fillRect(50, 50, 100, 100);

    requestAnimationFrame(render);
}

render();

document.body.appendChild(canvas);
