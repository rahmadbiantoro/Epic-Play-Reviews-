const canvas = document.getElementById('particles');

const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;

canvas.height = window.innerHeight;

const particlesArray = [];

const colors = ['#00e5ff', '#ff4081', '#76ff03'];

class Particle {

    constructor() {

        this.x = Math.random() * canvas.width;

        this.y = Math.random() * canvas.height;

        this.size = Math.random() * 3 + 1;

        this.speedX = Math.random() * 1 - 0.5;

        this.speedY = Math.random() * 1 - 0.5;

        this.color = colors[Math.floor(Math.random() * colors.length)];

    }

    update() {

        this.x += this.speedX;

        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;

        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

    }

    draw() {

        ctx.beginPath();

        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        ctx.fillStyle = this.color;

        ctx.shadowColor = this.color;

        ctx.shadowBlur = 10;

        ctx.fill();

    }

}

function init() {

    for (let i = 0; i < 80; i++) {

        particlesArray.push(new Particle());

    }

}

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particlesArray.forEach(particle => {

        particle.update();

        particle.draw();

    });

    requestAnimationFrame(animate);

}

init();

animate();

window.addEventListener('resize', () => {

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

});