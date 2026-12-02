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
let j = 1;
let minIndex = 0;

let comparisons = 0;
let swaps = 0;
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
        } else if (index === minIndex) {
            box.classList.add("swapping");
        } else if (index === j && j < numbers.length) {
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

    // Mencari angka terkecil
    if (j < numbers.length) {
        comparisons++;

        if (numbers[j] < numbers[minIndex]) {
            minIndex = j;

            document.getElementById("explanation").textContent =
                `${numbers[j]} lebih kecil. Ini menjadi nilai minimum sementara.`;
        } else {
            document.getElementById("explanation").textContent =
                `Bandingkan ${numbers[j]} dengan minimum ${numbers[minIndex]}. Minimum tidak berubah.`;
        }

        j++;
    }

    // Menempatkan angka minimum
    else {
        if (minIndex !== i) {
            [numbers[i], numbers[minIndex]] =
                [numbers[minIndex], numbers[i]];

            swaps++;

            document.getElementById("explanation").textContent =
                `Nilai minimum ${numbers[i]} dipindahkan ke posisi ${i + 1}.`;
        } else {
            document.getElementById("explanation").textContent =
                `${numbers[i]} sudah berada di posisi yang benar.`;
        }

        i++;

        if (i >= numbers.length - 1) {
            finishGame();
        } else {
            minIndex = i;
            j = i + 1;
        }
    }

    renderNumbers();
    updateStats();
    updateProgress();
}

function saveCompletion() {
    const data = readProgress();

    if (!data.selection) {
        data.selection = true;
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
        "Hebat! Selection Sort berhasil menyusun seluruh angka.";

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
    j = 1;
    minIndex = 0;

    comparisons = 0;
    swaps = 0;
    earned = 0;

    isFinished = false;

    document.getElementById("status").textContent = "Ready";
    document.getElementById("explanation").textContent =
        "Tekan Start atau Next Step untuk mencari angka terkecil.";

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