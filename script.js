
// ======================================
// REAL-TIME CLOCK
// ======================================

const clock = document.getElementById("clock");
const year = document.getElementById("year");

function updateClock() {
    const now = new Date();

    clock.textContent = now.toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    year.textContent = now.getFullYear();
}

updateClock();
setInterval(updateClock, 1000);


// ======================================
// HOURGLASS SAND ANIMATION
// ======================================

const hourglass = document.getElementById("hourglass");

const hourglassFrames = [
    "fa-hourglass-start",
    "fa-hourglass-half",
    "fa-hourglass-end"
];

let sandIndex = 0;

setInterval(() => {
    sandIndex = (sandIndex + 1) % hourglassFrames.length;

    hourglass.classList.remove(...hourglassFrames);
    hourglass.classList.add(hourglassFrames[sandIndex]);

}, 1000);


// ======================================
// MUSIC PLAYER
// ======================================

const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");
const progressFill = document.getElementById("progressFill");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);

    return min + ":" + String(sec).padStart(2, "0");
}


// PLAY / PAUSE

playBtn.addEventListener("click", async () => {
    if (audio.paused) {
        try {
            await audio.play();
        } catch (error) {
            console.error("Music playback error:", error);

            alert(
                "Không thể phát nhạc. Vui lòng kiểm tra liên kết nhạc hoặc kết nối mạng."
            );
        }
    } else {
        audio.pause();
    }
});


// PLAY ICON

audio.addEventListener("play", () => {
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    playBtn.setAttribute("aria-label", "Pause music");
});

audio.addEventListener("pause", () => {
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    playBtn.setAttribute("aria-label", "Play music");
});


// AUDIO INFORMATION

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
});

audio.addEventListener("durationchange", () => {
    duration.textContent = formatTime(audio.duration);
});


// PROGRESS

audio.addEventListener("timeupdate", () => {
    currentTime.textContent = formatTime(audio.currentTime);

    if (Number.isFinite(audio.duration) && audio.duration > 0) {
        const percentage =
            (audio.currentTime / audio.duration) * 100;

        progressFill.style.width = percentage + "%";

        progress.setAttribute(
            "aria-valuenow",
            Math.round(percentage)
        );
    }
});


// SEEK MUSIC

function seekMusic(clientX) {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) {
        return;
    }

    const rect = progress.getBoundingClientRect();

    if (!rect.width) return;

    const position = (clientX - rect.left) / rect.width;

    audio.currentTime =
        Math.max(0, Math.min(1, position)) * audio.duration;
}

progress.addEventListener("click", (event) => {
    seekMusic(event.clientX);
});


// KEYBOARD SEEK

progress.addEventListener("keydown", (event) => {
    if (!Number.isFinite(audio.duration)) return;

    if (event.key === "ArrowRight") {
        event.preventDefault();

        audio.currentTime = Math.min(
            audio.duration,
            audio.currentTime + 5
        );
    }

    if (event.key === "ArrowLeft") {
        event.preventDefault();

        audio.currentTime = Math.max(
            0,
            audio.currentTime - 5
        );
    }
});


// RESET WHEN FINISHED

audio.addEventListener("ended", () => {
    progressFill.style.width = "0%";
    currentTime.textContent = "0:00";
    progress.setAttribute("aria-valuenow", "0");
});


// AUDIO ERROR

audio.addEventListener("error", () => {
    console.error(
        "Không tải được file nhạc:",
        audio.currentSrc
    );
});


// ======================================
// AVATAR ERROR FALLBACK
// ======================================

const avatar = document.querySelector(".avatar img");

avatar.addEventListener("error", () => {
    avatar.style.display = "none";

    const avatarBox = avatar.parentElement;

    avatarBox.textContent = "L";
    avatarBox.style.color = "#a8ddff";
    avatarBox.style.display = "flex";
    avatarBox.style.alignItems = "center";
    avatarBox.style.justifyContent = "center";
    avatarBox.style.fontSize = "35px";
    avatarBox.style.fontWeight = "800";
});
