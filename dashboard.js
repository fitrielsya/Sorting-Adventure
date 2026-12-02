const STORAGE_KEY = "sortingAdventure";

function readProgress() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (error) {
        return {};
    }
}

function renderDashboard() {
    const data = readProgress();
    const xp = Number(data.totalXP) || 0;

    const level = Math.floor(xp / 100) + 1;
    const withinLevel = xp % 100;

    document.getElementById("dashboardXP").textContent = xp;

    document.getElementById("dashboardLevel").textContent =
        `Level ${level} - ${
            level === 1 ? "Beginner" :
            level === 2 ? "Learner" :
            "Algorithm Explorer"
        }`;

    document.getElementById("levelText").textContent =
        `${withinLevel} / 100 XP`;

    document.getElementById("levelBar").style.width =
        `${withinLevel}%`;

    ["bubble", "selection", "insertion"].forEach(name => {
        const done = Boolean(data[name]);

        document.getElementById(`${name}Status`).textContent =
            done ? "Completed ✓" : "Not Started";

        document.getElementById(`${name}CardStatus`).textContent =
            done ? "✓ Tantangan telah diselesaikan" : "Belum diselesaikan";
    });
}

renderDashboard();

window.addEventListener("storage", renderDashboard);