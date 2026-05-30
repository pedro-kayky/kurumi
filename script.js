


function checkPassword() {

  const password =
    document.getElementById("password").value;

  const correctPassword = "31/05/2000";



  if(password === correctPassword) {

    /* ESCONDE LOGIN */

    document.querySelector(".login-screen")
      .style.display = "none";

    /* DIMINUI ITENS CAINDO */

    clearInterval(fallingInterval);

    fallingInterval =
      setInterval(createFallingItem, 1200);

    /* MOSTRA SITE */

    document.getElementById("main-content")
      .style.display = "block";



    /* VOLTA PRO TOPO */

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });



    /* MUDA BACKGROUND */

    document.body.classList.add(
      "main-background"
    );



    /* MÚSICA */

    const music =
      document.getElementById("bg-music");

    music.volume = 0.15;

    music.play();

} else {

    document.getElementById("error-message")
      .innerText =
      "u forgot ur birthday matcha cheesecake?? 😭";

  }

}

    
const reasons = [

  "I love your smile ❤️",

  "I love how hard you work 🌸",

  "I love hearing your voice ☀️",

  "I love learning new things with you 📚",

  "I love how kind you are 💕",

  "I love every moment with you ✨",

  "You inspire me every day 🌷",

  "You make ordinary days special ❤️",

  "You bring out the best in me 🌟",

  "You make me laugh like no one else can 😂",

  "You have the most beautiful heart 💖",

  "You are my favorite person in the world 🌍",

  "You make every day brighter ☀️",

  "You fill my life with joy and laughter 🌈",

  "You make every moment special ❤️",

  "You are my sunshine on a cloudy day ☀️",

  "You have a heart of gold 💛",

  "You make the world a better place 🌍",

  "I love you more than words can express 💕",

  "I love you to the moon and back 🌙",

  "I love you with all my heart ❤️",

  "I love you endlessly ♾️",

  "I love you for who you are 🌼",

  "I love you just the way you are 🌸",

  "I love your laugh 😁",

  "I love your smile more than anything else in the world 🌍",

  "I love you more than all the stars in the sky 🌟",

  "I love your eyes 😍",

  "I love being yours 💕",

  "I love your joking 😆",

  "I love your hair💞",

  "I love your style 👗",

  "I love your intelligence 🧠",

  "I love your creativity 🎨",

  "I love being your personal trainer 🏋️‍♂️",

  "I love your cuddles 🐰",

  "I love how you always support me in everything I do 💪",

  "I love your determination and strength 💪",

  "I love how you always know how to make me feel better when I'm down 💖",

    "I love how you always know how to make me laugh when I'm feeling sad 😂",

    "I love your adventurous spirit 🌍",

    "I love your spontaneity and fun-loving nature 🎉",

    "I love how you always know how to make me feel special 💖",

    "I love your unique perspective on things 🌈",

    "I love your ability to find joy in the little things 🌼"


];



function showReason() {

  const randomReason =

    reasons[
      Math.floor(
        Math.random() * reasons.length
      )
    ];



  document
    .getElementById("love-reason")
    .innerText = randomReason;

}


  




/* CARTA */

function openLetter() {

  document.getElementById("letter-modal")
    .classList.remove("hidden");

}



/* FECHAR CARTA */

function closeLetter() {

  document.getElementById("letter-modal")
    .classList.add("hidden");

}


document.getElementById("bg-music")
  .play();

/* CONTADOR */


const startDate =
  new Date("2026-04-03T00:00:35");



function updateCounter() {

  const now =
    new Date();

  const difference =
    now - startDate;



  const days =
    Math.floor(
      difference / (1000 * 60 * 60 * 24)
    );



  const hours =
    Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    );



  const minutes =
    Math.floor(
      (difference / (1000 * 60)) % 60
    );



  const seconds =
    Math.floor(
      (difference / 1000) % 60
    );



  document.getElementById("counter").innerHTML =

    `
      ${days}d
      ${hours}h
      ${minutes}m
      ${seconds}s
    `;

}



/* ATUALIZA TODO SEGUNDO */

setInterval(updateCounter, 1000);

updateCounter();




/* ITENS CAINDO */

const container =
  document.querySelector(".falling-container");

const images = [
  "images/duolingo.png",
  "images/coelho.png"
];

function createFallingItem() {

  const item =
    document.createElement("img");

  const randomImage =
    images[Math.floor(Math.random() * images.length)];

  item.src =
    randomImage;

  item.classList.add("falling-item");



  if(randomImage.includes("coelho")) {
    item.classList.add("coelho");
  }



  item.style.left =
    Math.random() * window.innerWidth + "px";

  item.style.animationDuration =
    (Math.random() * 3 + 6) + "s";

  item.style.width =
    (Math.random() * 30 + 20) + "px";



  container.appendChild(item);



  setTimeout(() => {
    item.remove();
  }, 9000);

}



/* MAIS RÁPIDO NA TELA LOGIN */

let fallingInterval =
  setInterval(createFallingItem, 300);

const observer =
  new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if(entry.isIntersecting){

        entry.target.classList.add(
          "show-section"
        );

      }

    });

  }, {
    threshold: 0.2
  });

document
  .querySelectorAll(".hidden-section")
  .forEach(section => {

    observer.observe(section);

  });