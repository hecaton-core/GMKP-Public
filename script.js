const STORAGE_KEYS = {
    totalKisses: `${CONFIG.storage.namespace}:totalKisses`,
    letterUnlocked: `${CONFIG.storage.namespace}:letterUnlocked`
};

const kissButton = document.getElementById("kiss-button");
const loveMessage = document.getElementById("love-message");

// Initialize the customizable interface
function personalizeText(text) {
    return text
        .replaceAll("{recipient}", CONFIG.identity.recipient)
        .replaceAll("{sender}", CONFIG.identity.sender)
        .replaceAll("{origin}", CONFIG.identity.origin);
}

document.getElementById("app-subtitle").textContent =
    personalizeText(CONFIG.appearance.subtitle);

document.getElementById("app-title").textContent =
    personalizeText(CONFIG.appearance.title);

document.getElementById("app-intro").textContent =
    personalizeText(CONFIG.appearance.intro);

document.getElementById("kiss-button").textContent =
    personalizeText(CONFIG.appearance.buttonText);

document.getElementById("app-signature").textContent =
    personalizeText(CONFIG.appearance.signature);

let remainingMessages = [];

//about 1000 clicks letter : clicks-counter stored
//in localStorage to not lose already counted clicks
let totalKisses = Number(localStorage.getItem(STORAGE_KEYS.totalKisses)) || 0;
let letterUnlocked = localStorage.getItem(STORAGE_KEYS.letterUnlocked) === "true";

const loveOverlay = document.getElementById("love-overlay");
const closeLetter = document.getElementById("close-letter");
const reopenLetter = document.getElementById("reopen-letter");

//Flying emojis creation on-click
function createFlyingHearts() {
    const emojis = ["❤️", "💕", "💋", "🌸", "😘"];

    const buttonRect = kissButton.getBoundingClientRect();

    for (let i = 0; i < 3; i++) {
        const heart = document.createElement("span");

        heart.classList.add("flying-heart");

        heart.textContent = emojis[
            Math.floor(Math.random() * emojis.length)
        ];

        const startX = buttonRect.left +
            Math.random() * buttonRect.width;

        const startY = buttonRect.top +
            buttonRect.height / 2;

        const moveX = Math.random() * 160 - 80;

        heart.style.left = startX + "px";
        heart.style.top = startY + "px";
        heart.style.setProperty("--move-x", moveX + "px");

        document.body.appendChild(heart);

        heart.addEventListener("animationend", function () {
            heart.remove();
        });
    }
}

//Regarding the "end-of-cycle" gift
const giftOverlay = document.getElementById("gift-overlay");
const openGift = document.getElementById("open-gift");
const closeGift = document.getElementById("close-gift");
const giftMessage = document.getElementById("gift-message");

// Initialize customizable end-of-cycle gift
document.getElementById("gift-title").textContent =
    personalizeText(CONFIG.cycleGift.title);

document.getElementById("gift-description").textContent =
    personalizeText(CONFIG.cycleGift.description);

giftMessage.textContent =
    personalizeText(CONFIG.cycleGift.reward);

openGift.textContent =
    personalizeText(CONFIG.cycleGift.openButton);

closeGift.textContent =
    personalizeText(CONFIG.cycleGift.closeButton);

function showGift() {
    giftMessage.classList.add("hidden");
    openGift.classList.remove("hidden");
    giftOverlay.classList.remove("hidden");
}

openGift.addEventListener("click", function () {
    giftMessage.classList.remove("hidden");
    openGift.classList.add("hidden");
});

closeGift.addEventListener("click", function () {
    giftOverlay.classList.add("hidden");
});

function initializeSecretLetter() {
    const gift = CONFIG.secretGift;

    document.getElementById("letter-title").textContent =
        personalizeText(gift.title);

    document.getElementById("letter-subtitle").textContent =
        personalizeText(gift.subtitle);

    document.getElementById("letter-signature").textContent =
        personalizeText(gift.signature);

    closeLetter.textContent =
        personalizeText(gift.closeButton);

    reopenLetter.textContent =
        personalizeText(gift.reopenButton);

    const letterContent =
        document.getElementById("letter-content");

    letterContent.replaceChildren();

    gift.paragraphs.forEach(paragraph => {
        const p = document.createElement("p");

        p.textContent = personalizeText(paragraph);

        letterContent.appendChild(p);
    });
}

initializeSecretLetter();

//About the 1000-clicks letter
function showLoveLetter() {
    loveOverlay.classList.remove("hidden");
}

function hideLoveLetter() {
    loveOverlay.classList.add("hidden");
}

closeLetter.addEventListener("click", hideLoveLetter);
reopenLetter.addEventListener("click", showLoveLetter);

//If opened once, the button to read it again
//remains available on next visits.
if (letterUnlocked) {
    reopenLetter.classList.remove("hidden");
}

//MainEvent !
//On-click message generation from the list :
//Those already generated are dumped out until end of cycle
kissButton.addEventListener("click", function () {

    if (remainingMessages.length === 0) {
        remainingMessages = [...CONFIG.messages];
    }

    const randomIndex = Math.floor(
        Math.random() * remainingMessages.length
    );

    const selectedMessage = remainingMessages.splice(randomIndex, 1)[0];

    loveMessage.textContent = personalizeText(selectedMessage);
    totalKisses++;
    localStorage.setItem(STORAGE_KEYS.totalKisses, totalKisses);

    
    const secretUnlockedNow =
        totalKisses >= CONFIG.secretGift.unlockAt
        && !letterUnlocked;

    if (secretUnlockedNow) {
        letterUnlocked = true;

        localStorage.setItem(STORAGE_KEYS.letterUnlocked, "true");
        reopenLetter.classList.remove("hidden");
        showLoveLetter();

    } else if (remainingMessages.length === 0) {
        showGift();
    }

    createFlyingHearts();

});
