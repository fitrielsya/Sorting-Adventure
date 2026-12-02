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

let i = 1;
let j = 0;
let key = numbers[i];

let comparisons = 0;
let shifts = 0;
let earned = 0;

let xp = Number(readProgress().totalXP) || 0;

let isPlaying = false;
let isFinished = false;
let timer = null;

function renderNumbers() {
    const area = document.getElementById("numbers");
    area.innerHTML = "";

    numbers.forEach((number, index) => {
        const box = document.createElement("div");

        box.className = "number";
        box.textContent = number;

        if (isFinished || index < i) {
            box.classList.add("sorted");
        } else if (index === j + 1 && !isFinished) {
            box.classList.add("swapping");
        }

        area.appendChild(box);
    });
}

function updateStats() {
    document.getElementById("comparisons").textContent = comparisons;
    document.getElementById("swaps").textContent = shifts;
    document.getElementById("earned").textContent = earned;
    document.getElementById("xp").textContent = xp;
}

function updateProgress() {
    const percent = Math.min(
        100,
        Math.round(((i - 1) / (numbers.length - 1)) * 100)
    );

    document.getElementById("progress").style.width = percent + "%";
    document.getElementById("progressText").textContent = percent + "%";
}

function nextStep() {
    if (isFinished) return;

    // Membandingkan angka dengan key
    if (j >= 0 && numbers[j] > key) {
        comparisons++;

        numbers[j + 1] = numbers[j];
        shifts++;

        document.getElementById("explanation").textContent =
            `${numbers[j]} lebih besar dari ${key}. Geser angka ${numbers[j]} ke kanan.`;

        j--;
    } else {
        if (j >= 0) {
            comparisons++;
        }

        // Menyisipkan key ke posisi yang benar
        numbers[j + 1] = key;

        document.getElementById("explanation").textContent =
            `Angka ${key} berhasil disisipkan pada posisi ${j + 2}.`;

        i++;

        if (i >= numbers.length) {
            finishGame();
        } else {
            key = numbers[i];
            j = i - 1;
        }
    }

    renderNumbers();
    updateStats();
    updateProgress();
}

function saveCompletion() {
    const data = readProgress();

    if (!data.insertion) {
        data.insertion = true;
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

    document.getElementById("explanation").textContent =
        "Hebat! Semua angka berhasil diurutkan menggunakan Insertion Sort.";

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

    i = 1;
    j = 0;
    key = numbers[i];

    comparisons = 0;
    shifts = 0;
    earned = 0;

    isFinished = false;

    document.getElementById("status").textContent = "Ready";
    document.getElementById("explanation").textContent =
        "Tekan Start atau Next Step untuk memulai Insertion Sort.";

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

    i = 1;
    j = 0;
    key = numbers[i];

    renderNumbers();
    updateStats();
    updateProgress();

    document.getElementById("explanation").textContent =
        "Angka acak baru siap diurutkan!";
}

document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("nextBtn").addEventListener("click", nextStep);
document.getElementById("resetBtn").addEventListener("click", resetGame);
document.getElementById("randomBtn").addEventListener("click", randomGame);

renderNumbers();
updateStats();
updateProgress();