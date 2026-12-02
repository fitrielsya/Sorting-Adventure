const STORAGE_KEY = "sortingAdventure";

function readProgress() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (error) {
        return {};
    }
}

let numbers = [5, 2, 8, 1, 4];
let originalNumbers = [...numbers];

let i = 0;
let j = 0;

let comparisons = 0;
let swaps = 0;
let earned = 0;

let xp = Number(readProgress().totalXP) || 0;

let isPlaying = false;
let isFinished = false;
let timer = null;

const area = document.getElementById("numbers");
const explanation = document.getElementById("explanation");

function renderNumbers() {
    area.innerHTML = "";

    numbers.forEach((number, index) => {
        const box = document.createElement("div");

        box.className = "number";
        box.textContent = number;

        if (isFinished || index >= numbers.length - i) {
            box.classList.add("sorted");
        } else if (
            index === j || index === j + 1
        ) {
            box.classList.add("comparing");
        }

        area.appendChild(box);
    });
}

function updateStats() {
    document.getElementById("comparisons").textContent = comparisons;
    document.getElementById("swaps").textContent = swaps;
    document.getElementById("earned").textContent = earned;
    document.getElementById("xp").textContent = xp;
}

function updateProgress() {
    const total = numbers.length * (numbers.length - 1) / 2;

    const percent = Math.min(
        100,
        Math.round((comparisons / total) * 100)
    );

    document.getElementById("progress").style.width = percent + "%";
    document.getElementById("progressText").textContent = percent + "%";
}

function nextStep() {
    if (isFinished) return;

    const a = numbers[j];
    const b = numbers[j + 1];

    comparisons++;

    if (a > b) {
        numbers[j] = b;
        numbers[j + 1] = a;

        swaps++;

        explanation.textContent =
            `${a} lebih besar dari ${b}, jadi keduanya ditukar.`;
    } else {
        explanation.textContent =
            `${a} tidak lebih besar dari ${b}, jadi tidak perlu ditukar.`;
    }

    j++;

    if (j >= numbers.length - i - 1) {
        i++;
        j = 0;
    }

    if (i >= numbers.length - 1) {
        finishGame();
    }

    renderNumbers();
    updateStats();
    updateProgress();
}

function saveCompletion() {
    const data = readProgress();

    if (!data.bubble) {
        data.bubble = true;
        data.totalXP = (Number(data.totalXP) || 0) + 50;
        earned = 50;
    } else {
        earned = 0;
    }

    xp = Number(data.totalXP) || 0;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function finishGame() {
    if (isFinished) return;

    isFinished = true;
    stopGame();
    saveCompletion();

    document.getElementById("status").textContent = "Completed!";
    document.getElementById("result").style.display = "block";

    explanation.textContent =
        "Hebat! Semua angka berhasil diurutkan dari terkecil hingga terbesar.";

    document.getElementById("startBtn").disabled = true;
    document.getElementById("nextBtn").disabled = true;

    renderNumbers();
    updateStats();
    updateProgress();
}

function startGame() {
    if (isPlaying || isFinished) return;

    isPlaying = true;

    document.getElementById("status").textContent = "Running...";
    document.getElementById("startBtn").textContent = "▶ Running";

    timer = setInterval(nextStep, 900);
}

function stopGame() {
    clearInterval(timer);
    timer = null;
    isPlaying = false;

    document.getElementById("startBtn").textContent = "▶ Start";
}

function resetGame() {
    stopGame();

    numbers = [...originalNumbers];

    i = 0;
    j = 0;

    comparisons = 0;
    swaps = 0;
    earned = 0;

    isFinished = false;

    document.getElementById("status").textContent = "Ready";
    document.getElementById("explanation").textContent =
        "Tekan Start atau Next Step untuk memulai.";

    document.getElementById("result").style.display = "none";

    document.getElementById("startBtn").disabled = false;
    document.getElementById("nextBtn").disabled = false;

    renderNumbers();
    updateStats();
    updateProgress();
}

function randomGame() {
    resetGame();

    numbers = Array.from(
        { length: 5 },
        () => Math.floor(Math.random() * 20) + 1
    );

    originalNumbers = [...numbers];

    renderNumbers();

    explanation.textContent = "Angka acak baru siap diurutkan!";
}

document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("nextBtn").addEventListener("click", nextStep);
document.getElementById("resetBtn").addEventListener("click", resetGame);
document.getElementById("randomBtn").addEventListener("click", randomGame);

renderNumbers();
updateStats();
updateProgress();