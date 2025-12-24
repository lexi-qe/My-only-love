
/* HISTORIA */
let indice = 0;
const pantallas = document.querySelectorAll(".pantalla");

function siguiente() {
    pantallas[indice].classList.remove("activa");
    indice++;
    if (indice < pantallas.length) {
        pantallas[indice].classList.add("activa");
    }
}

/* NIEVE */
const contenedorNieve = document.querySelector(".nieve");

for (let i = 0; i < 60; i++) {
    const copo = document.createElement("div");
    copo.classList.add("copo");

    const size = Math.random() * 4 + 3;
    copo.style.width = size + "px";
    copo.style.height = size + "px";
    copo.style.left = Math.random() * 100 + "vw";
    copo.style.animationDuration = Math.random() * 6 + 6 + "s";
    copo.style.opacity = Math.random();

    contenedorNieve.appendChild(copo);
}

/* MÚSICA */
const musica = document.getElementById("musica");
let sonando = false;

function toggleMusica() {
    musica.volume = 0.7;
    if (!sonando) {
        musica.play().catch(err => {
            alert("No se pudo reproducir la música. Revisa can1.mp3");
            console.error(err);
        });
        sonando = true;
    } else {
        musica.pause();
        sonando = false;
    }
}