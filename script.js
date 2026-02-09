const text = "Every moment with you is special...\nSo I want to ask you something ❤️";

let i = 0;
let started = false;

function start() {
  if (started) return;
  started = true;

  document.getElementById("startBtn").style.display = "none";
  document.getElementById("music").play();

  typeWriter();
}

function typeWriter() {
  if (i < text.length) {
    document.getElementById("typeText").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 50);
  } else {
    document.getElementById("photo").classList.remove("hidden");
    document.getElementById("question").classList.remove("hidden");
    document.getElementById("buttons").classList.remove("hidden");
  }
}

function moveNo() {
  const btn = document.getElementById("noBtn");
  btn.style.position = "fixed";
  btn.style.top = Math.random() * (window.innerHeight - 50) + "px";
  btn.style.left = Math.random() * (window.innerWidth - 80) + "px";
}

function sayYes() {
  document.getElementById("buttons").classList.add("hidden");
  document.getElementById("question").innerHTML = "I knew it 😍❤️";
  document.getElementById("details").classList.remove("hidden");
}

/* hearts */
setInterval(() => {
  const heart = document.createElement("div");
  heart.innerHTML = "❤️";
  heart.classList.add("heart");
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 20 + "px";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 4000);
}, 300);
