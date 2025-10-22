const audio = document.getElementById("audio");
const subtitulos = document.getElementById("subtitulos");
const contenido = document.getElementById("contenido");
const intro = document.getElementById("intro");
const botonFinal = document.getElementById("boton-final");

// Mostrar el contenido después de la intro
setTimeout(() => {
  intro.style.display = "none";
  contenido.classList.add("visible");
  audio.play().catch(() => {
    // Si el navegador bloquea el autoplay, mostrar un botón de inicio
    const btn = document.createElement("button");
    btn.textContent = "▶ Reproducir Canción";
    btn.id = "playButton";
    btn.style.background = "#ff80b3";
    btn.style.color = "white";
    btn.style.border = "none";
    btn.style.padding = "15px 30px";
    btn.style.borderRadius = "25px";
    btn.style.fontSize = "1.2em";
    btn.style.cursor = "pointer";
    contenido.appendChild(btn);

    btn.addEventListener("click", () => {
      audio.play();
      btn.remove();
    });
  });
}, 7000);

// Letra sincronizada verso por verso
const letra = [
  { time: 0, text: "Todo el mundo habla de lo que es experto y me miran a mí" },
  { time: 8, text: "Cuando es mi turno de hablar, solamente puedo hablar de ti" },
  { time: 15, text: "Y yo no sé si de tantos detalles que empecé a contarles" },
  { time: 22, text: "Ya empezaron a aburrirse o a enamorarse de ti" },

  { time: 29, text: "Del colegio no me acuerdo nada" },
  { time: 33, text: "Fueron casi 20 años perdidos" },
  { time: 37, text: "Pero recuerdo con memoria fotográfica" },
  { time: 40, text: "Cada segundo que pasé contigo" },

  { time: 45, text: "Después de ti ya no soy lo que era" },
  { time: 49, text: "Me veo diferente por dentro y por fuera" },
  { time: 52, text: "Si me encontraran por la carretera" },
  { time: 56, text: "Seguro que nadie me reconociera" },

  { time: 59, text: "Después de ti ya no estoy tan perdido" },
  { time: 63, text: "Ya no me siento solo cuando estoy conmigo" },
  { time: 67, text: "Me gustas mucho" },
  { time: 70, text: "Y me gusto mucho más" },
  { time: 77, text: "Desde que estoy contigo" },


  { time: 83, text: "(Uh-uh, ah-ah)" },

  { time: 92, text: "Tú vas dejando flores por donde caminas" },
  { time: 95, text: "Y yo pude dejar rosas pero dejé espinas" },
  { time: 99, text: "Tomaste mi afán y lo hiciste descanso" },
  { time: 103, text: "Me hiciste pasar a tu mundo descalzo" },

  { time: 106, text: "Y ahora quiero ser más como tú" },
  { time: 109, text: "Y ahora quiero parecerme a ti" },
  { time: 113, text: "Y tú pintaste las nubes de azul" },
  { time: 116, text: "Tú eres más de lo que merecí" },

  { time: 120, text: "Y ahora quiero ser más como tú" },
  { time: 123, text: "Ahora quiero parecerme a ti" },
  { time: 127, text: "Tú llegaste y se prendió la luz" },
  { time: 131, text: "Eres más de lo que merecí" },

  { time: 135, text: "Después de ti ya no soy lo que era" },
  { time: 138, text: "Me veo diferente por dentro y por fuera" },
  { time: 142, text: "Si me encontraran por la carretera" },
  { time: 145, text: "Seguro que nadie me reconociera" },

  { time: 149, text: "Después de ti ya no estoy tan perdido" },
  { time: 152, text: "Ya no me siento solo cuando estoy conmigo" },
  { time: 156, text: "Me gustas mucho" },
  { time: 160, text: "Y me gusto mucho más" },
  { time: 166, text: "Desde que estoy contigo 💖" },
];

// Mostrar subtítulos sincronizados
audio.addEventListener("timeupdate", () => {
  const currentTime = audio.currentTime;
  const linea = letra.find((l, i) => {
    const siguiente = letra[i + 1];
    return currentTime >= l.time && (!siguiente || currentTime < siguiente.time);
  });

  if (linea) {
    subtitulos.textContent = linea.text;
    subtitulos.style.opacity = 1;
  } else {
    subtitulos.style.opacity = 0;
  }
});

// Corazones flotando
function crearCorazon() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 4 + Math.random() * 3 + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}
setInterval(crearCorazon, 800);

// Mostrar botón final cuando termina la canción
audio.addEventListener("ended", () => {
  botonFinal.classList.remove("oculto");
  botonFinal.style.opacity = 0;
  setTimeout(() => botonFinal.style.opacity = 1, 200);
});

botonFinal.addEventListener("click", () => {
  alert("💞 Eres y siempre serás el amor de mi vida 💞");
});

// 🌧️ Lluvia realista con diferentes tamaños, velocidades y brillos
function crearGotaRealista() {
  const gota = document.createElement("div");
  gota.classList.add("gota");

  // Variar tipo de gota: cercana, lejana o normal
  const tipo = Math.random();
  if (tipo < 0.2) gota.classList.add("cercana");
  else if (tipo < 0.5) gota.classList.add("lejana");

  // Algunas gotas tendrán brillo
  if (Math.random() < 0.15) gota.classList.add("brillo");

  // Posición y duración aleatoria
  gota.style.left = Math.random() * 100 + "vw";
  gota.style.animationDuration = 1.8 + Math.random() * 2.5 + "s";

  document.body.appendChild(gota);

  // Eliminar después de caer
  setTimeout(() => gota.remove(), 4000);
}

// Crear entre 2 y 4 gotas por ciclo (lluvia más continua)
setInterval(() => {
  const cantidad = 2 + Math.floor(Math.random() * 3);
  for (let i = 0; i < cantidad; i++) {
    crearGotaRealista();
  }
}, 120);

// 💦 Gotas deslizantes (efecto vidrio)
function crearGotaDeslizante() {
  const gota = document.createElement("div");
  gota.classList.add("gota-deslizante");

  // Algunas con brillo
  if (Math.random() < 0.3) {
    gota.classList.add("brillo");
  }

  // Posición aleatoria
  gota.style.left = Math.random() * 100 + "vw";

  // Duración aleatoria
  gota.style.animationDuration = 7 + Math.random() * 5 + "s";

  document.body.appendChild(gota);
  setTimeout(() => gota.remove(), 13000);
}

// Crear gotas deslizantes cada pocos segundos
setInterval(() => {
  if (Math.random() < 0.5) crearGotaDeslizante();
}, 2000);

// 🌧️ Reproducir sonido ambiental de lluvia junto con la canción
const lluviaAudio = document.getElementById("lluviaAudio");
lluviaAudio.volume = 0.25; // volumen bajo para no opacar la canción

// Iniciar ambos cuando empieza la canción
audio.addEventListener("play", () => {
  lluviaAudio.play().catch(() => {});
});

// Detener el sonido cuando acaba la canción
audio.addEventListener("ended", () => {
  lluviaAudio.pause();
  lluviaAudio.currentTime = 0;
});

// ⚡ Rayos realistas y destellos de luz
const destello = document.getElementById("destello");
const rayo = document.getElementById("rayo");

function crearRayoRamificado() {
  const ramificaciones = 2 + Math.floor(Math.random() * 3);
  for (let i = 0; i < ramificaciones; i++) {
    const r = document.createElement("div");
    r.classList.add("rayo-ramificado");
    r.style.left = Math.random() * 100 + "vw";
    r.style.top = Math.random() * 60 + "vh";
    r.style.setProperty("--angulo", `${Math.random() * 60 - 30}deg`);
    r.style.setProperty("--x", `${Math.random() * 50 - 25}px`);
    document.body.appendChild(r);
    setTimeout(() => r.remove(), 400);
  }
}

function mostrarRayoRealista() {
  if (Math.random() < 0.5) {
    document.body.classList.add("rayo-activo");

    // Flash principal
    rayo.style.opacity = 1;
    destello.style.opacity = 0.7;

    // Rayos ramificados
    crearRayoRamificado();

    // Parpadeo tipo relámpago (2–3 flashes)
    setTimeout(() => (rayo.style.opacity = 0), 150);
    setTimeout(() => (rayo.style.opacity = 1), 300);
    setTimeout(() => (rayo.style.opacity = 0), 450);
    setTimeout(() => (destello.style.opacity = 0), 1000);

    // Apagar efecto
    setTimeout(() => document.body.classList.remove("rayo-activo"), 1500);
  }
}

// Mostrar rayos cada 6–10 segundos
setInterval(mostrarRayoRealista, 6000 + Math.random() * 4000);


// --- Typewriter JS controlado (más fiable que animación CSS) ---
const textoCarta = document.getElementById("texto-carta");
const carta = document.getElementById("carta");

// Guarda el texto original (lo tomamos una vez)
if (!carta.dataset.fulltext) {
  carta.dataset.fulltext = textoCarta.textContent.trim();
}

// Función de máquina de escribir
function typeWriter(element, text, speed = 35) {
  // limpiar si hay algo
  element.textContent = "";
  element.classList.add("typing");

  let i = 0;
  // si ya existe un intervalo anterior, límpialo
  if (carta.dataset.typingInterval) {
    clearInterval(Number(carta.dataset.typingInterval));
    delete carta.dataset.typingInterval;
  }

  const intervalo = setInterval(() => {
    element.textContent += text.charAt(i);
    i++;
    // manejar saltos de línea explícitos (\n) si los hubiera
    if (i >= text.length) {
      clearInterval(intervalo);
      element.classList.remove("typing");
      delete carta.dataset.typingInterval;
    }
  }, speed);

  // guardar referencia para poder cancelarlo desde fuera
  carta.dataset.typingInterval = intervalo;
}

// Modificamos el evento que abre la carta para usar typeWriter
botonFinal.addEventListener("click", () => {
  botonFinal.classList.add("oculto");
  carta.classList.remove("oculto");

  setTimeout(() => {
    carta.classList.add("visible");
    // iniciar escritura usando el texto guardado
    const full = carta.dataset.fulltext || textoCarta.textContent.trim();
    typeWriter(textoCarta, full, 150); // velocidad en ms por caracter
  }, 200);

  // Corazones flotando mientras está abierta
  const intervaloCorazones = setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("carta-heart");
    heart.textContent = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }, 600);

  carta.dataset.intervalo = intervaloCorazones;

  // Pétalos cayendo
  const intervaloPetalos = setInterval(() => {
    const petalo = document.createElement("div");
    petalo.classList.add("petalo");
    petalo.textContent = "🌸";
    petalo.style.left = Math.random() * 100 + "vw";
    petalo.style.animationDuration = 5 + Math.random() * 5 + "s";
    document.body.appendChild(petalo);
    setTimeout(() => petalo.remove(), 10000);
  }, 800);

  carta.dataset.petalos = intervaloPetalos;
});

// Cerrar carta: cancelar animaciones e intervalos, mostrar mensaje final
document.addEventListener("click", (e) => {
  if (e.target.id === "cerrar-carta") {
    carta.classList.remove("visible");

    // cancelar typing si aún está en curso y poner texto completo
    if (carta.dataset.typingInterval) {
      clearInterval(Number(carta.dataset.typingInterval));
      delete carta.dataset.typingInterval;
      // mostrar texto completo inmediatamente
      const full = carta.dataset.fulltext || textoCarta.textContent.trim();
      textoCarta.textContent = full;
      textoCarta.classList.remove("typing");
    }

    setTimeout(() => carta.classList.add("oculto"), 1000);

    // Detener corazones y pétalos
    if (carta.dataset.intervalo) {
      clearInterval(Number(carta.dataset.intervalo));
      delete carta.dataset.intervalo;
    }
    if (carta.dataset.petalos) {
      clearInterval(Number(carta.dataset.petalos));
      delete carta.dataset.petalos;
    }

    // Mostrar mensaje final
    setTimeout(() => {
      const mensajeFinal = document.createElement("div");
      mensajeFinal.classList.add("mensaje-final");
      mensajeFinal.textContent = "Siempre tuyo 💍 — Tu Esposo";
      document.body.appendChild(mensajeFinal);
      setTimeout(() => mensajeFinal.remove(), 5000);
    }, 1200);
  }
});

