
"use strict";

// ======================================
// REAL-TIME CLOCK
// ======================================

const clock = document.getElementById("clock");
const year = document.getElementById("year");

function updateClock() {
    const now = new Date();

    if (clock) {
        clock.textContent = now.toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
    }

    if (year) {
        year.textContent = now.getFullYear();
    }
}

updateClock();
setInterval(updateClock, 1000);


// ======================================
// HOURGLASS SAND ANIMATION
// ======================================

const hourglass = document.getElementById("hourglass");

if (hourglass) {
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
}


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

    return `${min}:${String(sec).padStart(2, "0")}`;
}

function updatePlayButton(isPlaying) {
    if (!playBtn) return;

    playBtn.innerHTML = isPlaying
        ? '<i class="fa-solid fa-pause"></i>'
        : '<i class="fa-solid fa-play"></i>';

    playBtn.setAttribute(
        "aria-label",
        isPlaying ? "Pause music" : "Play music"
    );
}

function updateProgress() {
    if (!audio) return;

    if (currentTime) {
        currentTime.textContent = formatTime(audio.currentTime);
    }

    if (
        progressFill &&
        progress &&
        Number.isFinite(audio.duration) &&
        audio.duration > 0
    ) {
        const percentage =
            (audio.currentTime / audio.duration) * 100;

        progressFill.style.width = percentage + "%";

        progress.setAttribute(
            "aria-valuenow",
            Math.round(percentage)
        );
    }
}

if (audio && playBtn) {
    audio.volume = 0.7;

    // PLAY / PAUSE
    playBtn.addEventListener("click", async () => {
        if (!audio.paused) {
            audio.pause();
            return;
        }

        try {
            await audio.play();
        } catch (error) {
            console.error("Music playback error:", error);
            updatePlayButton(false);

            alert(
                "Không thể phát nhạc. Vui lòng kiểm tra liên kết MP3 hoặc kết nối mạng."
            );
        }
    });

    // PLAY / PAUSE ICON
    audio.addEventListener("play", () => {
        updatePlayButton(true);
    });

    audio.addEventListener("pause", () => {
        updatePlayButton(false);
    });

    // AUDIO INFORMATION
    audio.addEventListener("loadedmetadata", () => {
        if (duration) {
            duration.textContent = formatTime(audio.duration);
        }

        updateProgress();
    });

    audio.addEventListener("durationchange", () => {
        if (duration) {
            duration.textContent = formatTime(audio.duration);
        }
    });

    // UPDATE PROGRESS
    audio.addEventListener("timeupdate", updateProgress);

    // SEEK MUSIC
    function seekMusic(clientX) {
        if (
            !progress ||
            !Number.isFinite(audio.duration) ||
            audio.duration <= 0
        ) {
            return;
        }

        const rect = progress.getBoundingClientRect();

        if (!rect.width) return;

        const position = Math.max(
            0,
            Math.min(1, (clientX - rect.left) / rect.width)
        );

        audio.currentTime = position * audio.duration;
        updateProgress();
    }

    if (progress) {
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
    }

    // MUSIC ENDED
    audio.addEventListener("ended", () => {
        updatePlayButton(false);

        if (progressFill) {
            progressFill.style.width = "0%";
        }

        if (currentTime) {
            currentTime.textContent = "0:00";
        }

        if (progress) {
            progress.setAttribute("aria-valuenow", "0");
        }
    });

    // AUDIO ERROR
    audio.addEventListener("error", () => {
        updatePlayButton(false);

        console.error("Audio loading error:", {
            source: audio.currentSrc,
            errorCode: audio.error?.code,
            errorMessage: audio.error?.message
        });
    });

    // INITIAL STATE
    updatePlayButton(false);

    if (currentTime) {
        currentTime.textContent = "0:00";
    }

    if (duration) {
        duration.textContent = "0:00";
    }

    // LOAD ONLINE AUDIO
    audio.load();
}


// ======================================
// AVATAR ERROR FALLBACK
// ======================================

const avatar = document.querySelector(".avatar img");

if (avatar) {
    avatar.addEventListener("error", () => {
        avatar.style.display = "none";

        const avatarBox = avatar.parentElement;

        if (avatarBox) {
            avatarBox.textContent = "L";
            avatarBox.style.color = "#a8ddff";
            avatarBox.style.display = "flex";
            avatarBox.style.alignItems = "center";
            avatarBox.style.justifyContent = "center";
            avatarBox.style.fontSize = "35px";
            avatarBox.style.fontWeight = "800";
        }
    });
}
