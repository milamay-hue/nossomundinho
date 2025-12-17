// CARTINHA ANIMADA
const text = "Oi amor… sei que você está aí na França, mas eu precisava te abraçar de algum jeito. Então fiz isso aqui 💕Aproveite esse porquê esse site é exclusivo, só pra vc🙃💕";
const typingEl = document.getElementById("typing");
let index = 0;

function typeText() {
  if (index < text.length) {
    typingEl.textContent += text.charAt(index);
    index++;
    setTimeout(typeText, 40);
  }
}
typeText();

// BOTÃO ENTRAR
document.getElementById("enter").addEventListener("click", () => {
  document.getElementById("memories").classList.remove("hidden");
  document.getElementById("countdown").classList.remove("hidden");
  document.getElementById("memories").scrollIntoView({ behavior: "smooth" });
});

// MEMÓRIAS
const memories = [
  {
    img: "assets/images/memoria-01.jpg",
    text: "Aqui estávamos tão pequenininhas , nunca imaginaria que estava abraçando o amor da minha vida. ."
  },
  {
    img: "assets/images/memoria-04.jpg",
    text: "A época que estávamos escondendo o nosso amor🙃"
  },
  {
    img: "assets/images/memoria-02.jpg",
    text: "O dia que nem eu e nem o Rodrigo lembramos kkk"
  },
  {
    img: "assets/images/memoria-03.jpg",
    text: "Agradeço ao farrula por me juntar com o amor da minha vida!"
  },
  {
    img: "assets/images/memoria-05.jpg",
    text: "Nesse dia eu queria muito pegar na sua mão"
  },
  {
    img: "assets/images/memoria-06.jpg",
    text: "Essa é a minha foto favorita de todos os tempos💕"
  },
  {
    img: "assets/images/memoria-07.jpg",
    text: "Esse dia é inesquecível por diversos motivos hehehe"
  },
  {
    img: "assets/images/memoria-08.jpg",
    text: "Ah meu amor, eu não queria que tivesse passado o seu aniversário dessa forma. Tentei fazer o possível para te dar um dia bom."
  },
  {
    img: "assets/images/memoria-09.jpg",
    text: "AHH QUE MULHER MARAVILHOSA🥵"
  },
  {
    img: "assets/images/memoria-10.jpg",
    text: "eu AMO esse vídeo!"
  },
  {
    img: "assets/images/memoria-11.jpg",
    text: "Somos tão lindas juntas meu amor😊"
  },
  {
    img: "assets/images/memoria-12.jpg",
    text: "Esse vídeo tem um ar de casa para mim, vc é a minha casa! (só ta faltando o Lôui"
  },
  {
    img: "assets/images/memoria-13.jpg",
    text: "O dia da nossa primeira compra!A primeira de muitas!!! Como eu amo ser sua meu bem"
  }

];

const imgEl = document.getElementById("memory-img");
const textEl = document.getElementById("memory-text");

function showRandomMemory() {
  const random = Math.floor(Math.random() * memories.length);
  imgEl.src = memories[random].img;
  textEl.textContent = memories[random].text;
}

document.getElementById("new-memory").addEventListener("click", showRandomMemory);
showRandomMemory();

// CONTADOR (ALTERE A DATA)
const targetDate = new Date("2025-02-01T00:00:00");
const timerEl = document.getElementById("timer");

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  timerEl.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

setInterval(updateCountdown, 1000);
updateCountdown();
