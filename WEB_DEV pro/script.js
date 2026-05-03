// ------------ CONFIG ------------

// ✏ Change this to your secret answer
const CORRECT_ANSWER = "28122024";

// ✏ Letter text (typing animation will use this)
const letterParagraphs = [
  "It had been exactly 1yr,4 months and 4 days from when our friendship of almost 10 yrs took an endless curve to this beautifull Relationship,and truly I LOVE U sooooo muchhh ♾️ ",
  "I know its had been difficult for both of us like literally now its about 4months+ we had met each other,but seriously we will get that worth of waiting u know like:more tasty me😁. ",
  "All i need is u always and im sorry if i make u sad or angry i dont meant it to like never.I only know how much im waiting for u to come and hug u sooo tighty with lots of kisses and i will seriously,ek baar yeh sab sort ho i will send u the exact timing when i will come. I WILL(95% sure)",
  "I just wanted to write this letter to u like aise hi mnn kiya bht kuch bolna hota h lekin all i just want to say u that thank u for being in my life thats all, ur the most precious gift to me and i never want to loose u.I know u think practically but just i dont want any kind of emotional disconnection in our love.I know that this long distance had made things a bit uneasy but ik when we meet i gonna love u like forever",
  "LOVE U MERI JAAN, and I MISS U the most😘😖",
];

// ------------ ELEMENTS ------------

const gateScreen = document.getElementById("gate-screen");
const envelopeScreen = document.getElementById("envelope-screen");
const letterScreen = document.getElementById("letter-screen");

const answerInput = document.getElementById("answer-input");
const submitBtn = document.getElementById("submit-answer");
const errorMsg = document.getElementById("error-message");

const openBtn = document.getElementById("open-letter-btn");
const envelope = document.querySelector(".envelope");

const letterBody = document.querySelector(".letter-body");
const surpriseCard = document.getElementById("surprise-card");

const heartsContainer = document.getElementById("hearts-container");

// ------------ GATE LOGIC ------------

function checkAnswer() {
  const userAns = answerInput.value.trim().toLowerCase();
  if (userAns === CORRECT_ANSWER.toLowerCase()) {
    errorMsg.textContent = "";
    gateScreen.classList.add("hidden");
    envelopeScreen.classList.remove("hidden");
  } else {
    errorMsg.textContent = "Seriously!!! you don't know that ?🥲";
  }
}

submitBtn.addEventListener("click", checkAnswer);

answerInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkAnswer();
  }
});

// ------------ ENVELOPE → LETTER ------------

openBtn.addEventListener("click", () => {
  envelope.classList.add("open");

  // little delay to enjoy flap animation
  setTimeout(() => {
    envelopeScreen.classList.add("hidden");
    letterScreen.classList.remove("hidden");

    // start typing letter & boost hearts
    startTyping();
    burstHearts();
  }, 650);
});

// ------------ TYPING ANIMATION ------------

let paragraphIndex = 0;
let charIndex = 0;
let isTyping = false;

function typeNextChar() {
  if (paragraphIndex >= letterParagraphs.length) {
    // Typing finished → show surprise
    if (surpriseCard.classList.contains("hidden")) {
      surpriseCard.classList.remove("hidden");
      burstHearts(); // extra hearts for the surprise
    }
    return;
  }

  if (!isTyping) return;

  // Create <p> for this paragraph if new
  if (charIndex === 0) {
    const p = document.createElement("p");
    p.classList.add("typed-line");
    letterBody.appendChild(p);
  }

  const currentText = letterParagraphs[paragraphIndex];
  const currentP = letterBody.querySelectorAll(".typed-line")[paragraphIndex];

  currentP.textContent += currentText[charIndex];
  charIndex++;

  // Speed settings
  const normalDelay = 40;
  const endOfParagraphPause = 500;

  if (charIndex < currentText.length) {
    setTimeout(typeNextChar, normalDelay);
  } else {
    // move to next paragraph
    paragraphIndex++;
    charIndex = 0;
    setTimeout(typeNextChar, endOfParagraphPause);
  }
}

function startTyping() {
  if (isTyping) return;
  isTyping = true;
  letterBody.innerHTML = ""; // clear just in case
  paragraphIndex = 0;
  charIndex = 0;
  typeNextChar();
}

// ------------ FLOATING HEARTS ------------

// Regular floating hearts
function createHeart() {
  const heart = document.createElement("span");
  heart.classList.add("heart");
  heart.textContent = "❤";

  const x = Math.random() * 100; // vw
  const size = 16 + Math.random() * 18; // px
  const duration = 4 + Math.random() * 3; // s

  heart.style.left = x + "vw";
  heart.style.fontSize = size + "px";
  heart.style.animationDuration = duration + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000 + 500);
}

// Burst of hearts (for surprise moments)
function burstHearts() {
  for (let i = 0; i < 15; i++) {
    setTimeout(createHeart, i * 80);
  }
}

// Gentle continuous hearts in the background
setInterval(createHeart, 900);

// Auto play video on hover
document.querySelectorAll(".photo-strip video").forEach((vid) => {
  vid.addEventListener("mouseenter", () => {
    vid.play();
  });

  vid.addEventListener("mouseleave", () => {
    vid.pause();
    vid.currentTime = 0; // Reset to start
  });
});