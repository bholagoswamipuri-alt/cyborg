// ===============================
// Typing Animation
// ===============================

const text = "WELCOME TO THE CYBER FUTURE";
const typing = document.getElementById("typing");

let i = 0;

function typeWriter() {

    if (!typing) return;

    if (i < text.length) {

        typing.innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter, 100);

    }

}

window.onload = typeWriter;


// ===============================
// Navbar Background on Scroll
// ===============================

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {

        nav.style.background = "rgba(5,8,22,0.95)";
        nav.style.backdropFilter = "blur(10px)";
        nav.style.boxShadow = "0 5px 20px rgba(0,255,255,.2)";

    }

    else {

        nav.style.background = "transparent";
        nav.style.boxShadow = "none";

    }

});


// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({

                behavior: "smooth"

            });

    });

});


// ===============================
// Floating Particles
// ===============================

function createParticle() {

    const particle = document.createElement("span");

    particle.style.position = "fixed";

    particle.style.width = "5px";

    particle.style.height = "5px";

    particle.style.background = "#00f7ff";

    particle.style.borderRadius = "50%";

    particle.style.left = Math.random() * window.innerWidth + "px";

    particle.style.top = window.innerHeight + "px";

    particle.style.opacity = Math.random();

    particle.style.pointerEvents = "none";

    particle.style.boxShadow = "0 0 10px cyan";

    document.body.appendChild(particle);

    let pos = window.innerHeight;

    let speed = Math.random() * 3 + 1;

    const move = setInterval(() => {

        pos -= speed;

        particle.style.top = pos + "px";

        if (pos < -20) {

            clearInterval(move);

            particle.remove();

        }

    }, 20);

}

setInterval(createParticle, 180);


// ===============================
// Reveal Animation
// ===============================

const revealElements = document.querySelectorAll(".card,.stat,.about,.contact");

window.addEventListener("scroll", () => {

    const trigger = window.innerHeight * 0.85;

    revealElements.forEach(el => {

        const top = el.getBoundingClientRect().top;

        if (top < trigger) {

            el.style.opacity = "1";

            el.style.transform = "translateY(0)";

        }

    });

});

revealElements.forEach(el => {

    el.style.opacity = "0";

    el.style.transform = "translateY(60px)";

    el.style.transition = ".8s";

});


// ===============================
// Hero Button Effect
// ===============================

const heroBtn = document.querySelector(".btn");

if (heroBtn) {

    heroBtn.addEventListener("click", () => {

        heroBtn.innerHTML = "🚀 Launching...";

        setTimeout(() => {

            heroBtn.innerHTML = "Explore";

        }, 2000);

    });

}


// ===============================
// Contact Form
// ===============================

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("✅ Message Sent Successfully!");

        form.reset();

    });

}


// ===============================
// Mouse Glow Effect
// ===============================

const glow = document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "25px";
glow.style.height = "25px";
glow.style.borderRadius = "50%";
glow.style.background = "rgba(0,255,255,.3)";
glow.style.pointerEvents = "none";
glow.style.filter = "blur(10px)";
glow.style.zIndex = "9999";

document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX - 10 + "px";
    glow.style.top = e.clientY - 10 + "px";

});