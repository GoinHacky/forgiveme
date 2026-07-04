// ---------- Floating hearts ----------
const heartsContainer = document.getElementById("hearts");
const heartChars = ["♥", "💗", "💖", "💕", "🤍"];

function spawnHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 12 + Math.random() * 26 + "px";
  const duration = 6 + Math.random() * 8;
  heart.style.animationDuration = duration + "s";
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}

setInterval(spawnHeart, 450);

// ---------- Envelope open ----------
const envelope = document.getElementById("envelope");
const hero = document.getElementById("hero");
const letterContent = document.getElementById("letterContent");

function openLetter() {
  envelope.classList.add("open");
  setTimeout(() => {
    hero.classList.add("hidden");
    letterContent.classList.add("visible");
    letterContent.scrollIntoView({ behavior: "smooth" });
  }, 900);
}

envelope.addEventListener("click", openLetter);

// ---------- Playful "Not yet" button ----------
const noBtn = document.getElementById("noBtn");
const noMessages = [
  "Not yet...",
  "Please? 🥺",
  "Give me a chance ♥",
  "I'll do better, promise",
  "Pretty please, Chylle?",
  "My heart is in your hands 💔",
  "Just one more chance? 🙏",
];
let noIndex = 0;

noBtn.addEventListener("click", () => {
  noIndex = (noIndex + 1) % noMessages.length;
  noBtn.textContent = noMessages[noIndex];
  // Gently shrink the "no" and grow the "yes"
  const yesBtn = document.getElementById("yesBtn");
  const currentScale = parseFloat(noBtn.dataset.scale || "1");
  const newScale = Math.max(0.6, currentScale - 0.08);
  noBtn.dataset.scale = newScale;
  noBtn.style.transform = `scale(${newScale})`;
  yesBtn.style.transform = `scale(${1 + (1 - newScale) * 1.2})`;
});

// ---------- Forgiveness overlay ----------
const yesBtn = document.getElementById("yesBtn");
const overlay = document.getElementById("overlay");
const closeOverlay = document.getElementById("closeOverlay");

function celebrate() {
  overlay.classList.add("show");
  // Heart burst
  for (let i = 0; i < 30; i++) {
    setTimeout(spawnHeart, i * 40);
  }
}

yesBtn.addEventListener("click", celebrate);
closeOverlay.addEventListener("click", () => {
  overlay.classList.remove("show");
});
