/* ===============================
   INITIAL ELEMENTS
================================ */
const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

/* ===============================
   NO BUTTON – ALWAYS RUNS AWAY
================================ */
noBtn.addEventListener("mouseover", () => {
  const newX = Math.floor(Math.random() * questionContainer.offsetWidth);
  const newY = Math.floor(Math.random() * questionContainer.offsetHeight);

  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
});

/* ===============================
   YES BUTTON – DODGE ONLY 2 TIMES
================================ */
let yesDodgeCount = 0;

const yesOriginal = {
  position: getComputedStyle(yesBtn).position
};

function moveYesButton() {
  const minJump = 10;
  const maxJump = 30;

  const dirX = Math.random() < 0.5 ? -1 : 1;
  const dirY = Math.random() < 0.5 ? -1 : 1;

  const moveX = (minJump + Math.random() * (maxJump - minJump)) * dirX;
  const moveY = (minJump + Math.random() * (maxJump - minJump)) * dirY;

  yesBtn.style.position = "relative";
  yesBtn.style.left = moveX + "px";
  yesBtn.style.top = moveY + "px";
}

/* ✅ YES SUCCESS LOGIC (WRAPPED PROPERLY) */
function handleYesSuccess() {
  questionContainer.style.display = "none";
  heartLoader.style.display = "inherit";

  setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "inherit";
    gifResult.play();
  }, 3000);
}

/* ✅ YES CLICK HANDLER */
yesBtn.addEventListener("click", (e) => {
  if (yesDodgeCount < 2) {
    e.preventDefault();
    yesDodgeCount++;
    moveYesButton();
    return;
  }

  // Restore original position
  yesBtn.style.position = yesOriginal.position;
  yesBtn.style.left = "";
  yesBtn.style.top = "";

  // 🔥 CONTINUE NORMAL FLOW
  handleYesSuccess();
});




/* ===============================
   MAIL FLOW
================================ */
const memoriesBtn = document.querySelector(".Our-Love-Memories");
const mailScreen = document.querySelector(".mail-screen");
const mailGridScreen = document.querySelector(".mail-grid-screen");
const openMainMail = document.getElementById("openMainMail");

memoriesBtn.addEventListener("click", () => {
  resultContainer.style.display = "none";
  mailScreen.style.display = "flex";
  startLoveRain();
});

openMainMail.addEventListener("click", () => {
  mailScreen.style.display = "none";
  mailGridScreen.style.display = "flex";
  startLoveRain();
});

/* ===============================
   LOVE RAIN (SAFE)
================================ */
const loveRain = document.getElementById("love-rain");
let rainInterval = null;

function startLoveRain() {
  if (!loveRain || rainInterval) return;

  rainInterval = setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";

    const hearts = ["💗","💖","❤️","💕","💚","🩵","❤️‍🔥","🩷","💛","💙","💜","🩶","💓","💘"];
    heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 16 + Math.random() * 18 + "px";
    heart.style.animationDuration = 3 + Math.random() * 2 + "s";

    loveRain.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
  }, 200);
}

function stopLoveRain() {
  clearInterval(rainInterval);
  rainInterval = null;
  if (loveRain) loveRain.innerHTML = "";
}

/* ===============================
   LETTER VIEWER
================================ */
const letters = [
  {
    image: "assets/memories/1.jpg",
    text: "Out of all the moments in my life, this one is my favorite 💖 when i am with you i am the most happiest person 🤗 when you are accecpted my love that moment i felt very happy ☺️ mana iddaram chaala happy ga unnam but godavalu valla dooram vachindi anthey kani mana paina chaala kullukunaru bangaramm ardam chesuko veyy bujjuluu  mana madhya enni vachina kalsi unnam ☺️ antha devudu manalni andhukeyy kalipedu i love uu soo muchh wifey ❤️ "
  },
  {
    image: "assets/memories/2.jpg",
    text: "Every smile of yours makes my world brighter ✨ mana iddarini choosi enthamandhi sacharo manaki telsu andhukeyy nanna secret ga undham ahh tarvata manam bayataki vellipotham iddaram kalsi undachu mana future chaala bavuntadhi 😚 nanna nuvvu annav kadha nenu yedisthey pattinchukolaa ani akkada nuvvu feel aithe ikkada nenu feel avuthaa nuvvu yedisthey nenu yedustha nuvvu ante na amma bangaramm ❤️  "
  },
  {
    image: "assets/memories/3.jpg",
    text: "You are my calm, my chaos, and my forever 🫶 when i saw this photo my eyes is full of tears months before how we are now how we are when i am with ur happy bcuz of some mistakes we got some distance in our relationship 🥺 i wanna be with you forever nanna ❤️ nenu ennijanmalu aina netho undham anukni unanu soo nenu ninnu sachina vadhalanu bangaramm eyy situation aina sare nenu chusukuntanu niku na paina nammakam unte deniki reply istav anukuntuna  "
  },
  {
    image: "assets/memories/4.jpg",
    text: "No matter what happens, I’ll always choose you ❤️ nenu eppudo fix aiyaa anni nithoney naku anni nuvvey ani na pranpancham eyy nuvvu aipoyaveyy pellama nikunenu ante entha istamo naku teslu veyy pellama 🤗 nuvvu nannu vadalav ani naku telsu nuvu nuvvu ante naku pichi veyy nenu pakkana unte na prema tattukolev 😝 love reach kaledhu inka nunchi choodu bangaramm 😘 manchiga iddaru pillalu 😋 i love uu soo muchh amma ❤️ "
  }
];

const mailItems = document.querySelectorAll(".mail-item");
const letterScreen = document.querySelector(".letter-screen");
const letterImage = document.getElementById("letterImage");
const letterMessage = document.getElementById("letterMessage");
const backBtn = document.getElementById("backToMails");

mailItems.forEach(item => {
  item.addEventListener("click", () => {
    const index = item.dataset.index;
    const data = letters[index];

    letterImage.src = data.image;
    letterMessage.innerText = data.text;

    mailGridScreen.style.display = "none";
    letterScreen.style.display = "flex";
  });
});

backBtn.addEventListener("click", () => {
  letterScreen.style.display = "none";
  mailGridScreen.style.display = "flex";
});


