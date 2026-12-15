// ========================================
// SOCIAL MEDIA LINKS
// ========================================

const YOUTUBE_URL = "https://www.youtube.com/@AniVerseAI-u3s";
const TELEGRAM_URL = "https://t.me/+L2_f_Sh7hMMxNDJl";

// ========================================
// GET RESOURCE ID
// ========================================

const params = new URLSearchParams(window.location.search);
const resourceId = params.get("id") || "video001";

// ========================================
// HTML ELEMENTS
// ========================================

const youtubeBtn = document.getElementById("youtube-btn");
const telegramBtn = document.getElementById("telegram-btn");
const unlockBtn = document.getElementById("unlock-btn");

const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

// ========================================
// REMEMBER CHANNEL VISITS
// ========================================

let youtubeVisited =
    localStorage.getItem(resourceId + "_youtube") === "true";

let telegramVisited =
    localStorage.getItem(resourceId + "_telegram") === "true";

let resourceURL = "";
let resourceReady = false;
let resourceFailed = false;

// ========================================
// LOCK AND UNLOCK DOWNLOAD BUTTON
// ========================================

function updateUnlockButton() {

    const bothVisited = youtubeVisited && telegramVisited;
    const canUnlock = bothVisited && resourceReady;

    unlockBtn.disabled = !canUnlock;

    if (resourceFailed) {

        unlockBtn.textContent = "⚠️ Resource Unavailable";

    } else if (!resourceReady) {

        unlockBtn.textContent = "⏳ Loading Resource...";

    } else if (canUnlock) {

        unlockBtn.textContent = "📥 Download Resource";

    } else {

        unlockBtn.textContent = "🔒 Complete Both Steps to Unlock";

    }
}

// ========================================
// UPDATE PROGRESS
// ========================================

function updateProgress() {

    let completed = 0;

    if (youtubeVisited) {

        completed++;

        youtubeBtn.classList.add("completed");

        document.getElementById("youtube-status")
            .textContent = "✓";
    }

    if (telegramVisited) {

        completed++;

        telegramBtn.classList.add("completed");

        document.getElementById("telegram-status")
            .textContent = "✓";
    }

    const percentage = (completed / 2) * 100;

    progressBar.style.width = percentage + "%";

    progressText.textContent = completed + "/2";

    updateUnlockButton();
}

// ========================================
// YOUTUBE BUTTON
// ========================================

youtubeBtn.addEventListener("click", function () {

    window.open(YOUTUBE_URL, "_blank", "noopener,noreferrer");

    youtubeVisited = true;

    localStorage.setItem(resourceId + "_youtube", "true");

    updateProgress();
});

// ========================================
// TELEGRAM BUTTON
// ========================================

telegramBtn.addEventListener("click", function () {

    window.open(TELEGRAM_URL, "_blank", "noopener,noreferrer");

    telegramVisited = true;

    localStorage.setItem(resourceId + "_telegram", "true");

    updateProgress();
});

// ========================================
// LOAD RESOURCE
// ========================================

async function loadResource() {

    resourceReady = false;
    resourceFailed = false;

    updateUnlockButton();

    try {

        const response = await fetch("resources.json");

        if (!response.ok) {
            throw new Error("Unable to load resources");
        }

        const resources = await response.json();

        const resource = resources[resourceId];

        if (!resource || !resource.url) {
            throw new Error("Resource not found");
        }

        document.getElementById("resource-title")
            .textContent = resource.title;

        document.getElementById("resource-description")
            .textContent = resource.description;

        resourceURL = resource.url;

        resourceReady = true;

        updateUnlockButton();

    } catch (error) {

        resourceReady = false;
        resourceFailed = true;

        updateUnlockButton();

        console.error(error);
    }
}

// ========================================
// DOWNLOAD BUTTON
// ========================================

unlockBtn.addEventListener("click", function () {

    if (
        youtubeVisited &&
        telegramVisited &&
        resourceReady &&
        resourceURL
    ) {

        window.open(
            resourceURL,
            "_blank",
            "noopener,noreferrer"
        );
    }
});

// ========================================
// INITIALIZE WEBSITE
// ========================================

updateProgress();
loadResource();