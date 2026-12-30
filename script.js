
const song = document.getElementById("song");
const music = document.getElementById("music");
const notice = document.getElementById("notice");

// PAGE NAVIGATION
function show(id) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.toggle("active", page.id === id);
    });

    window.scrollTo(0, 0);

    document.querySelector(".envelope")
        ?.classList.remove("opening");
}

// OPEN ENVELOPE
function openMail() {
    const envelope = document.querySelector(".envelope");

    if (envelope.classList.contains("opening")) {
        return;
    }

    envelope.classList.add("opening");

    playMusic();

    setTimeout(() => {
        show("menu");
    }, 650);
}

// PLAY BACKGROUND MUSIC
let firstPlay = true;

async function playMusic() {
    try {
        song.volume = 0.5;

        // Start at the chorus on the first play
        if (firstPlay) {
            song.currentTime = 110;
        }

        await song.play();
        firstPlay = false;

        music.textContent = "Ⅱ";
        notice.textContent = "";

    } catch (error) {
        notice.textContent = "Tap the music button to play.";
    }
}

// MUSIC PLAY AND PAUSE BUTTON
music.onclick = function () {
    if (song.paused) {
        playMusic();
    } else {
        song.pause();
        music.textContent = "♫";
    }
};

// OPEN GIFT
function openGift() {
    show("opened");
    confetti();
}

// BIRTHDAY CONFETTI
function confetti() {
    const colors = [
        "#b65b78",
        "#fff8ed",
        "#d19c48",
        "#ff85a2",
        "#ffffff"
    ];

    const shapes = ["♥", "✦", "★", "♡"];

    for (let i = 0; i < 80; i++) {
        const piece = document.createElement("span");

        piece.className = "confetti";
        piece.textContent = shapes[i % shapes.length];

        piece.style.left = Math.random() * 100 + "vw";
        piece.style.color = colors[i % colors.length];
        piece.style.fontSize = 12 + Math.random() * 20 + "px";
        piece.style.animationDelay = Math.random() * 0.8 + "s";

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 4000);
    }
}

// HANDLE MISSING PICTURES
document.querySelectorAll("img").forEach(img => {
    function fallback() {
        const filename = img.getAttribute("src");

        img.onerror = null;

        img.src = "data:image/svg+xml," + encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg"
                 viewBox="0 0 320 240">

                <rect width="320" height="240"
                      fill="#ead0d7"/>

                <text x="160" y="110"
                      text-anchor="middle"
                      fill="#79354e"
                      font-size="20">
                    Photo unavailable
                </text>

                <text x="160" y="145"
                      text-anchor="middle"
                      fill="#79354e"
                      font-size="15">
                    Check image filename
                </text>
            </svg>
        `);

        console.warn("Missing image:", filename);
    }

    img.onerror = fallback;

    if (img.complete && !img.naturalWidth) {
        fallback();
    }
});
