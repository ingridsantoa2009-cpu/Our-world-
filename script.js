// PERSONALIZE AQUI: troque os exemplos pelos detalhes de vocês.

const CONFIG = {

  placeOne: "Meu cantinho",

  placeTwo: "Seu cantinho",

  playlistUrl: "https://open.spotify.com/",

  memories: [

    {
      image: "",
      caption: "Um momento que guardo com carinho"
    },

    {
      image: "",
      caption: "Um dia especial para nós"
    },

    {
      image: "",
      caption: "Uma lembrança que sempre me faz sorrir"
    },

    {
      image: "",
      caption: "Mais um pedacinho da nossa história"
    },

    {
      image: "",
      caption: "Aquele instante inesquecível"
    },

    {
      image: "",
      caption: "Meu registro favorito"
    }

  ],

  letters: [

    {
      title: "Quando sentir saudade",
      hint: "para os dias em que a distância pesar",

      text: `Meu amor,

Se você abriu esta carta, queria poder estar pertinho agora.

Enquanto isso não é possível, espero que estas palavras façam você se sentir um pouquinho mais acompanhado.

A distância não diminui o carinho que tenho por você.

Lembre-se: existe alguém aqui torcendo por você e esperando pelo próximo abraço.

Com amor.`
    },

    {
      title: "Quando precisar sorrir",
      hint: "um lembrete das nossas pequenas alegrias",

      text: `Oi, meu bem!

Queria te lembrar de alguma coisa boa: gosto de dividir a vida com você, inclusive nas coisas mais simples.

Espero que seu dia fique mais leve.

Guarde um sorriso para quando a gente se encontrar!

Com carinho.`
    },

    {
      title: "Quando não conseguir dormir",
      hint: "uma companhia em forma de palavras",

      text: `Boa noite, meu amor.

Respire, descanse e deixe o amanhã esperar um pouquinho.

Mesmo longe, desejo que você tenha uma noite tranquila.

Que esta carta seja um lembrete gentil de que você é muito especial para mim.

Durma bem. ♡`
    },

    {
      title: "Quando tiver um dia difícil",
      hint: "para lembrar que você não está só",

      text: `Eu sei que nem todos os dias são fáceis.

Não precisa resolver tudo de uma vez.

Vá com calma, respeite seu tempo e lembre-se de tudo o que você já superou.

Estou na sua torcida.

Um dia de cada vez. ♡`
    },

    {
      title: "Quando quiser lembrar de nós",
      hint: "um pequeno passeio pelas nossas memórias",

      text: `Pense em uma lembrança nossa que faça você sorrir.

Eu tenho várias guardadas com muito carinho.

A história que estamos construindo é feita desses pequenos instantes — e ainda temos tantos pela frente.

Com amor.`
    },

    {
      title: "Quando abrir só porque sim",
      hint: "porque você merece uma surpresa",

      text: `Surpresa!

Não precisava de um motivo para receber uma cartinha.

Só queria deixar registrado que você é importante para mim e que fico feliz por ter você na minha vida.

Um beijo cheio de carinho. ♡`
    }

  ],

  futurePlans: [

    "Conhecer um lugar novo de mãos dadas.",

    "Ter um dia inteiro sem olhar o relógio.",

    "Experimentar aquele restaurante que sempre comentamos.",

    "Tirar muitas fotografias juntos.",

    "Criar novas lembranças para colocar neste cantinho."

  ]

};


// GALERIA DE FOTOGRAFIAS

const memoryGrid = document.getElementById("memoryGrid");

CONFIG.memories.forEach((memory, index) => {

  const card = document.createElement("article");

  card.className = "memory-card";

  card.style.setProperty(
    "--tilt",
    `${[-1.5, 1, -0.5, 1.4, -1, .7][index % 6]}deg`
  );

  const photo = document.createElement("div");

  photo.className = "memory-photo";

  if (memory.image) {

    const img = document.createElement("img");

    img.src = memory.image;

    img.alt = memory.caption;

    img.onerror = () => {
      photo.innerHTML = "FOTO AQUI ♡";
    };

    photo.appendChild(img);

  } else {

    photo.textContent = "FOTO AQUI ♡";

  }

  const caption = document.createElement("p");

  caption.className = "memory-caption";

  caption.textContent = memory.caption;

  card.append(photo, caption);

  memoryGrid.appendChild(card);

});


// CARTAS INTERATIVAS

const letterGrid = document.getElementById("letterGrid");

const modal = document.getElementById("letterModal");

CONFIG.letters.forEach(letter => {

  const button = document.createElement("button");

  button.className = "letter-card";

  button.type = "button";

  button.innerHTML = '<span class="letter-icon">💌</span>';

  const title = document.createElement("strong");

  title.textContent = letter.title;

  const hint = document.createElement("small");

  hint.textContent = letter.hint;

  button.append(title, hint);

  button.addEventListener("click", () => {

    document.getElementById("modalTitle").textContent = letter.title;

    document.getElementById("modalText").textContent = letter.text;

    modal.classList.add("open");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

  });

  letterGrid.appendChild(button);

});


// FECHAR CARTAS

function closeModal() {

  modal.classList.remove("open");

  modal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

}

modal.querySelectorAll("[data-close]").forEach(el => {

  el.addEventListener("click", closeModal);

});

document.addEventListener("keydown", event => {

  if (event.key === "Escape") closeModal();

});


// DISTÂNCIA E PLAYLIST

document.getElementById("placeOne").textContent = CONFIG.placeOne;

document.getElementById("placeTwo").textContent = CONFIG.placeTwo;

document.getElementById("playlistLink").href = CONFIG.playlistUrl;


// LISTA DE SONHOS

document.getElementById("futureList").innerHTML = CONFIG.futurePlans.map(item =>

  `<div class="future-item"><span>✧</span>${escapeHtml(item)}</div>`

).join("");


// PROTEÇÃO DOS TEXTOS INSERIDOS NO HTML

function escapeHtml(value) {

  return String(value).replace(/[&<>"']/g, char => ({

    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"

  }[char]));

}


// MENU PARA CELULAR

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Fechar menu" : "Abrir menu"
  );

});

navLinks.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Abrir menu");

  });

});
