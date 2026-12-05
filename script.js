
let currentPage = 0;

const pages = document.querySelectorAll(".page");

// Display the selected page
function showPage(index) {

    document.querySelectorAll("video").forEach(video => {
        video.pause();
    });

    pages.forEach(page => {
        page.classList.remove("active");
    });

    currentPage = index;

    pages[currentPage].classList.add("active");

    window.scrollTo(0, 0);
}

// Next page
function nextPage() {

    if (currentPage < pages.length - 1) {
        showPage(currentPage + 1);
    }
}

// Open the apology letter
function openLetter() {

    document.getElementById("letter")
        .classList.remove("hidden");

    document.getElementById("letterHint")
        .classList.add("hidden");

    document.querySelector(".envelope")
        .classList.add("hidden");
}

// When Madam Ji forgives
function forgive() {

    showPage(pages.length - 1);

    for (let i = 0; i < 80; i++) {
        setTimeout(createCelebration, i * 50);
    }
}

// When she is still angry
function needTime() {

    document.getElementById("response").innerHTML =
        "Koi baat nahi, Madam Ji. 🥺<br>" +
        "Aap apna time lo.<br>" +
        "Sorry toh dil se hi bola hai.";
}

// Restart the website
function restart() {

    document.getElementById("letter")
        .classList.add("hidden");

    document.getElementById("letterHint")
        .classList.remove("hidden");

    document.querySelector(".envelope")
        .classList.remove("hidden");

    document.getElementById("response").innerText = "";

    document.querySelectorAll("video").forEach(video => {
        video.pause();
        video.currentTime = 0;
    });

    showPage(0);
}

// Floating cute background emojis
function createHeart() {

    const heart = document.createElement("div");

    const symbols = [
        "🌸", "✨", "🌷", "🧸",
        "🎀", "🦋", "🤍"
    ];

    heart.className = "heart";

    heart.innerText =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 4 + 4 + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8500);
}

// Celebration animation
function createCelebration() {

    const item = document.createElement("div");

    const symbols = [
        "🎉", "🥳", "✨", "🌸",
        "🤝", "🏍️", "🧇"
    ];

    item.className = "heart";

    item.innerText =
        symbols[Math.floor(Math.random() * symbols.length)];

    item.style.left = Math.random() * 100 + "%";

    item.style.fontSize =
        Math.random() * 30 + 20 + "px";

    item.style.animationDuration =
        Math.random() * 3 + 3 + "s";

    document.getElementById("hearts").appendChild(item);

    setTimeout(() => {
        item.remove();
    }, 6500);
}

let sorryCount = 0;

const sorryMessages = [
    "Areyyyy Madam Ji! Sorryyyy naaa! 🥺",

    "Hey Devi Ji, iss nadaan dost ko kshama kar dijiye! 🙏🏻",

    "Bike meri thi, memories hum dono ki thi. Sorry Ji! 🏍️",

    "Na koi hisaab, na koi ehsaan. Bas apni dosti! 🌸",

    "Haath jod kar maafi chahta hoon, Madam Ji! 🙇🏻‍♂️",

    "Ek stupid si baat bol di. Genuinely sorry yaar! 🥹",

    "Aage se no ginwana, only ghoomna aur masti! 🧇",

    "Devi Ji, aap apna time lo. Sorry dil se bola hai. 🌷"
];

function needTime() {

    document.getElementById("popupMessage").innerText =
        sorryMessages[sorryCount % sorryMessages.length];

    document.getElementById("sorryPopup").style.display =
        "flex";

    sorryCount++;
}

function closePopup() {

    document.getElementById("sorryPopup").style.display =
        "none";
}