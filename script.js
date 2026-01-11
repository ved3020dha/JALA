let openedCount = 0;

function openLetter() {
  document.getElementById("opening").classList.remove("active");
  document.getElementById("letterScreen").classList.add("active");

  const music = document.getElementById("bgMusic");
  music.volume = 0.6;
  music.play();

  setInterval(createHeart, 400);
}

function showSections() {
  document.getElementById("letterScreen").classList.remove("active");
  document.getElementById("sectionsScreen").classList.add("active");
}

function openHidden(n) {
  document.getElementById("sectionsScreen").classList.remove("active");
  document.getElementById("hiddenScreen").classList.add("active");

  openedCount++;
  document.getElementById("hiddenText").innerText =
    `This is hidden message ${n}`;
}

function backToSections() {
  document.getElementById("hiddenScreen").classList.remove("active");

  if (openedCount >= 3) {
    document.getElementById("restartScreen").classList.add("active");
  } else {
    document.getElementById("sectionsScreen").classList.add("active");
  }
}

function restart() {
  location.reload();
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "💗";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 3 + Math.random() * 3 + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}

