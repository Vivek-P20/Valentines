const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const popup = document.getElementById("popup");

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

yesBtn.addEventListener("click", () => {
    popup.style.display = "block";
    launchHearts();
    launchRoses();
});

function launchHearts() {
    for (let i = 0; i < 50; i++) {
        const heart = document.createElement("div");
        heart.innerHTML = "💖";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "100vh";
        heart.style.fontSize = "30px";
        heart.style.animation = "float 3s linear";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 3000);
    }
}

function launchRoses() {
    for (let i = 0; i < 20; i++) {
        const rose = document.createElement("div");
        rose.innerHTML = "🌹";
        rose.style.position = "fixed";
        rose.style.left = Math.random() * 100 + "vw";
        rose.style.top = "-50px";
        rose.style.fontSize = "30px";
        rose.style.animation = "fall 4s linear";
        document.body.appendChild(rose);

        setTimeout(() => rose.remove(), 4000);
    }
}

const style = document.createElement("style");
style.innerHTML = `
@keyframes float {
  from { transform: translateY(0); }
  to { transform: translateY(-100vh); }
}

@keyframes fall {
  from { transform: translateY(0); }
  to { transform: translateY(110vh); }
}`;
document.head.appendChild(style);
