const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");

let curX = 0;
let curY = 0;

document.addEventListener("mousemove", (e) => {
    curX = e.clientX;
    curY = e.clientY;
});

class Area {
    constructor(x, y, w, h) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
    }

    contains(px, py) {
        return px >= this.x && px <= this.x + this.w &
               py >= this.y && py <= this.y + this.h;
    }
}

const wp = new Image();
wp.src = "https://wallpapers.com/images/hd/1920x1080-hd-space-gq0s9dv5gwk75txg.jpg";

function render() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(wp, 0, 0, canvas.width, canvas.height);

    const start = new Area(0, 0, 70, 35);

    ctx.fillStyle = "#1e1e1e";
    ctx.fillRect(0, 0, canvas.width, 35);

    if(start.contains(curX, curY)) {
        ctx.beginPath();
        ctx.fillStyle = "#2e2e2e";
        ctx.roundRect(5, 5, 60, 25, 25);
        ctx.fill();
    }

    ctx.beginPath();
    ctx.fillStyle = "white";
    ctx.roundRect(15, 13, 25, 8, 8);
    ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = "grey";
    ctx.roundRect(45, 15, 5, 5, 5);
    ctx.fill();

    requestAnimationFrame(render);
}

render();

document.body.appendChild(canvas);
