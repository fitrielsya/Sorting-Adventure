
// =================================
// SORTING ADVENTURE
// BUBBLE SORT SIMULATOR
// =================================

// 1. DATA AWAL
let numbers = [5, 2, 8, 1, 4];

let originalNumbers = [...numbers];

let i = 0;
let j = 0;
let comparisons = 0;
let swaps = 0;
let xp = 0;
let earned = 0;

let isPlaying = false;
let isFinished = false;
let timer = null;

// 2. MENGAMBIL ELEMEN HTML
const numberArea = document.getElementById("numbers");
const explanation = document.getElementById("explanation");

// 3. MENAMPILKAN ANGKA
function renderNumbers() {

    numberArea.innerHTML = "";

    numbers.forEach((number, index) => {

        const box = document.createElement("div");

        box.className = "number";

        box.textContent = number;

        // Angka yang sedang dibandingkan
        if (!isFinished && (index === j || index === j + 1)
            && j < numbers.length - i - 1) {

            box.classList.add("comparing");
        }

        // Angka yang sudah terurut
        if (isFinished || index >= numbers.length - i) {

            box.classList.add("sorted");
        }

        numberArea.appendChild(box);

    });

}

// 4. UPDATE STATISTIK
function updateStats() {

    document.getElementById("comparisons").textContent = comparisons;

    document.getElementById("swaps").textContent = swaps;

    document.getElementById("earned").textContent = earned;

    document.getElementById("xp").textContent = xp;

}

// 5. UPDATE PROGRESS BAR
function updateProgress() {

    let total = numbers.length * (numbers.length - 1) / 2;

    let completed = comparisons;

    let percent = Math.min(
        100,
        Math.round((completed / total) * 100)
    );

    document.getElementById("progress").style.width =
        percent + "%";

    document.getElementById("progressText").textContent =
        percent + "%";

}

// 6. SATU LANGKAH BUBBLE SORT
function nextStep() {

    if (isFinished) return;

    const a = numbers[j];
    const b = numbers[j + 1];

    comparisons++;

    // Membandingkan dua angka
    if (a > b) {

        explanation.textContent =
            `Angka ${a} lebih besar dari ${b}. ` +
            `Kita tukar posisinya!`;

        // Proses pertukaran angka
        numbers[j] = b;
        numbers[j + 1] = a;

        swaps++;

    } else {

        explanation.textContent =
            `Angka ${a} lebih kecil atau sama dengan ${b}. ` +
            `Tidak perlu ditukar.`;

    }

    // Pindah ke perbandingan berikutnya
    j++;

    // Jika satu putaran selesai
    if (j >= numbers.length - i - 1) {

        i++;
        j = 0;

    }

    // Jika semua putaran selesai
    if (i >= numbers.length - 1) {

        finishGame();

    }

    renderNumbers();
    updateStats();
    updateProgress();

}

// 7. MENYELESAIKAN PERMAINAN
function finishGame() {

    isFinished = true;

    stopGame();

    earned = 50;
    xp += earned;

    document.getElementById("status").textContent =
        "Completed!";

    document.getElementById("result").style.display =
        "block";

    explanation.textContent =
        "Hebat! Semua angka berhasil diurutkan dari terkecil hingga terbesar.";

    renderNumbers();
    updateStats();
    updateProgress();

    document.getElementById("startBtn").disabled = true;
    document.getElementById("nextBtn").disabled = true;

}

// 8. MEMULAI SIMULASI OTOMATIS
function startGame() {

    if (isPlaying || isFinished) return;

    isPlaying = true;

    document.getElementById("status").textContent =
        "Running...";

    document.getElementById("startBtn").textContent =
        "▶ Running";

    timer = setInterval(nextStep, 900);

}

// 9. MENGHENTIKAN SIMULASI
function stopGame() {

    clearInterval(timer);

    timer = null;

    isPlaying = false;

    document.getElementById("startBtn").textContent =
        "▶ Start";

}

// 10. RESET PERMAINAN
function resetGame() {

    stopGame();

    numbers = [...originalNumbers];

    i = 0;
    j = 0;

    comparisons = 0;
    swaps = 0;
    earned = 0;

    isFinished = false;

    document.getElementById("status").textContent =
        "Ready";

    document.getElementById("explanation").textContent =
        "Tekan Start untuk memulai simulasi.";

    document.getElementById("result").style.display =
        "none";

    document.getElementById("startBtn").disabled = false;
    document.getElementById("nextBtn").disabled = false;

    renderNumbers();
    updateStats();
    updateProgress();

}

// 11. MEMBUAT ANGKA ACAK
function randomGame() {

    resetGame();

    numbers = Array.from(
        { length: 5 },
        () => Math.floor(Math.random() * 20) + 1
    );

    originalNumbers = [...numbers];

    renderNumbers();

    explanation.textContent =
        "Angka baru telah dibuat. Silakan mulai tantangan!";

}

// 12. MENGHUBUNGKAN TOMBOL
document.getElementById("startBtn")
    .addEventListener("click", startGame);

document.getElementById("nextBtn")
    .addEventListener("click", nextStep);

document.getElementById("resetBtn")
    .addEventListener("click", resetGame);

document.getElementById("randomBtn")
    .addEventListener("click", randomGame);

// 13. MENAMPILKAN GAME PERTAMA KALI
renderNumbers();
updateStats();
updateProgress();
