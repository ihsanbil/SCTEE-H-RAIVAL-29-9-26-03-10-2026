/* ==========================================================
   SCRIPT.JS - SATU JAVASCRIPT UNTUK SEMUA HALAMAN BELAJAR
   Berisi logika untuk Pertemuan 1 (While), 2 (For), dan 3 (Break).
   Menggunakan detektor otomatis untuk mengenali halaman aktif.
   ========================================================== */

// Fungsi pembantu penunda waktu (slow motion) agar jalannya loop bisa diikuti oleh mata anak-anak
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));


/* ==========================================================
   KODE UNTUK PERTEMUAN 1: WHILE LOOP (POMPA BALON)
   ========================================================== */
if (document.getElementById("btn-pump")) {
    // 1. Ambil elemen HTML yang dibutuhkan
    const btnPump = document.getElementById("btn-pump");
    const btnReset = document.getElementById("btn-reset");
    const balloon = document.getElementById("balloon");
    const limitInput = document.getElementById("limit-input");
    const statusBox = document.getElementById("status-box");
    const consoleOutput = document.getElementById("console-output");
    const codeValLimit = document.getElementById("code-val-limit");

    let ukuranBalon = 80; // Ukuran awal balon
    let isRunning = false;

    // Fungsi menulis pesan ke layar monitor robot
    function printWhileConsole(text) {
        consoleOutput.innerHTML += `> ${text}<br>`;
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
    }

    // Fungsi memberi warna sorot (highlight) pada baris kode yang sedang berjalan
    function highlightWhileLine(lineNum) {
        for (let i = 1; i <= 6; i++) {
            const line = document.getElementById(`code-line-${i}`);
            if (line) line.classList.remove("active");
        }
        const activeLine = document.getElementById(`code-line-${lineNum}`);
        if (activeLine) activeLine.classList.add("active");
    }

    // Fungsi utama menjalankan simulasi while loop
    async function startPumpLoop() {
        if (isRunning) return;
        isRunning = true;

        // Kunci tombol & input agar tidak diklik ganda
        btnPump.disabled = true;
        limitInput.disabled = true;
        consoleOutput.innerHTML = "";

        let batasAman = parseInt(limitInput.value);
        if (isNaN(batasAman) || batasAman < 50) {
            batasAman = 180;
            limitInput.value = 180;
        }

        printWhileConsole("Sistem Pompa Aktif... Robot bersiap memompa.");
        codeValLimit.innerText = batasAman; // Tampilkan angka batas aman di kode visual
        await sleep(1000);

        // [Baris 1] Setel ukuran balon awal
        highlightWhileLine(1);
        ukuranBalon = 80;
        balloon.style.fontSize = ukuranBalon + "px";
        balloon.innerText = "🎈";
        balloon.className = "balloon";
        printWhileConsole(`[Baris 1] Menyetel ukuran awal balon = ${ukuranBalon}px`);
        await sleep(1500);

        // [Baris 2] Setel batas aman
        highlightWhileLine(2);
        printWhileConsole(`[Baris 2] Menyetel Batas Aman Pompa = ${batasAman}px`);
        await sleep(1500);

        statusBox.innerText = "🤖 Robot mulai mengecek kondisi 'while'...";

        // --- INI MULAI PERULANGAN WHILE ---
        // Selama ukuranBalon kurang dari batasAman, jalankan isi di dalam loop
        while (ukuranBalon < batasAman) {
            // [Baris 3] Cek kondisi
            highlightWhileLine(3);
            statusBox.innerText = `🤖 Cek: Apakah ukuran (${ukuranBalon}px) < batas aman (${batasAman}px)?`;
            printWhileConsole(`[Baris 3] Cek kondisi: Apakah ${ukuranBalon} < ${batasAman}?`);
            await sleep(1500);

            printWhileConsole(`👉 BENAR! Ukuran masih aman. Tambah pompa.`);
            
            // [Baris 5] Naikkan ukuran balon
            highlightWhileLine(5);
            ukuranBalon = ukuranBalon + 20;
            balloon.style.fontSize = ukuranBalon + "px";
            printWhileConsole(`[Baris 5] Balon dipompa! Ukuran naik menjadi: ${ukuranBalon}px`);
            statusBox.innerText = "🎈 Pompa sedang meniup balon (+20px)...";

            // Efek balon bergoyang jika hampir meletus
            if (ukuranBalon >= 200 && ukuranBalon <= 220) {
                balloon.classList.add("danger");
                printWhileConsole("⚠️ Hati-hati! Balon bergoyang panik karena terlalu besar!");
            }

            // Jika meletus (melebihi batas karet balon 220px)
            if (ukuranBalon > 220) {
                highlightWhileLine(5);
                balloon.innerText = "💥";
                balloon.className = "balloon pop";
                printWhileConsole("❌ DUARRR!!! Balon meletus karena dipompa melebihi kekuatan maksimal (220px)!");
                statusBox.innerText = "💥 Balon MELETUS! Batas aman kamu terlalu tinggi!";
                isRunning = false;
                btnPump.disabled = false;
                limitInput.disabled = false;
                return; // Berhenti seketika
            }
            await sleep(1500);
        }
        // --- SELESAI PERULANGAN WHILE ---

        // Cek terakhir pembuktian loop selesai
        highlightWhileLine(3);
        printWhileConsole(`[Baris 3] Cek: Apakah ${ukuranBalon} < ${batasAman}?`);
        printWhileConsole(`👉 SALAH! Karena ukuran balon sudah ${ukuranBalon}px (tidak kurang dari ${batasAman}px).`);
        await sleep(1500);

        // Keluar dari loop
        highlightWhileLine(6);
        printWhileConsole("[Baris 6] Loop Selesai! Robot mematikan pompa.");
        statusBox.innerText = "🎉 Sukses! Balon terpompa dengan aman tanpa meletus!";

        isRunning = false;
        btnPump.disabled = false;
        limitInput.disabled = false;
    }

    // Fungsi merestart permainan balon
    function resetWhileGame() {
        if (isRunning) return;
        ukuranBalon = 80;
        balloon.style.fontSize = ukuranBalon + "px";
        balloon.innerText = "🎈";
        balloon.className = "balloon";
        statusBox.innerText = "🤖 Robot direset! Siap memompa lagi.";
        consoleOutput.innerHTML = "Menunggu robot dinyalakan...";
        for (let i = 1; i <= 6; i++) {
            const line = document.getElementById(`code-line-${i}`);
            if (line) line.classList.remove("active");
        }
    }

    // Pasang tombol pemicu
    btnPump.addEventListener("click", startPumpLoop);
    btnReset.addEventListener("click", resetWhileGame);
}


/* ==========================================================
   KODE UNTUK PERTEMUAN 2: FOR LOOP (HIAS KUE)
   ========================================================== */
if (document.getElementById("btn-decorate")) {
    const btnDecorate = document.getElementById("btn-decorate");
    const btnReset = document.getElementById("btn-reset");
    const candleHolder = document.getElementById("candle-holder");
    const candleInput = document.getElementById("candle-input");
    const statusBox = document.getElementById("status-box");
    const consoleOutput = document.getElementById("console-output");
    const codeValLimit = document.getElementById("code-val-limit");

    let isRunning = false;

    function printForConsole(text) {
        consoleOutput.innerHTML += `> ${text}<br>`;
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
    }

    function highlightForLine(lineNum) {
        for (let i = 1; i <= 5; i++) {
            const line = document.getElementById(`code-line-${i}`);
            if (line) line.classList.remove("active");
        }
        const activeLine = document.getElementById(`code-line-${lineNum}`);
        if (activeLine) activeLine.classList.add("active");
    }

    async function startDecoration() {
        if (isRunning) return;
        isRunning = true;

        btnDecorate.disabled = true;
        candleInput.disabled = true;
        candleHolder.innerHTML = "";
        consoleOutput.innerHTML = "";

        let targetLilin = parseInt(candleInput.value);
        if (isNaN(targetLilin) || targetLilin < 1) {
            targetLilin = 1;
            candleInput.value = 1;
        } else if (targetLilin > 10) {
            targetLilin = 10;
            candleInput.value = 10;
        }

        printForConsole("Sistem Kue Aktif... Robot koki menyiapkan lilin.");
        codeValLimit.innerText = targetLilin;
        await sleep(1000);

        // [Baris 1] Setel target lilin
        highlightForLine(1);
        printForConsole(`[Baris 1] Menentukan jumlah lilin target = ${targetLilin}`);
        statusBox.innerText = `👨‍🍳 Robot menyiapkan ${targetLilin} lilin...`;
        await sleep(1500);

        // --- INI MULAI PERULANGAN FOR ---
        // Nilai i dihitung mulai dari 1 sampai targetLilin, bertambah 1 setiap putaran (i++)
        for (let i = 1; i <= targetLilin; i++) {
            // [Baris 2] Cek kondisi perulangan
            highlightForLine(2);
            statusBox.innerText = `👨‍🍳 Cek: Apakah lilin ke-${i} <= Target (${targetLilin})?`;
            printForConsole(`[Baris 2] Cek: Apakah i (${i}) <= ${targetLilin}?`);
            await sleep(1500);

            printForConsole(`👉 BENAR! Ayo letakkan lilin ke-${i} di atas kue.`);
            
            // [Baris 4] Pasang lilin di kue
            highlightForLine(4);
            statusBox.innerText = `🕯️ Memasang lilin ke-${i} di atas kue...`;

            // Tambahkan lilin ke HTML kue
            const newCandle = document.createElement("span");
            newCandle.className = "candle";
            newCandle.innerText = "🕯️";
            candleHolder.appendChild(newCandle);

            printForConsole(`[Baris 4] Lilin ke-${i} berhasil terpasang! 🕯️`);
            await sleep(1500);

            // [Baris 5] Akhir loop: tambah hitungan i
            highlightForLine(5);
            printForConsole(`[Baris 5] Akhir putaran: Hitungan i ditambah 1 (i++).`);
            await sleep(1000);
        }
        // --- SELESAI PERULANGAN FOR ---

        // Cek kondisi akhir setelah keluar loop (i sudah bertambah melebihi target)
        let iSelesai = targetLilin + 1;
        highlightForLine(2);
        statusBox.innerText = `👨‍🍳 Cek akhir: i = ${iSelesai}`;
        printForConsole(`[Baris 2] Cek akhir: Apakah i (${iSelesai}) <= ${targetLilin}?`);
        printForConsole(`👉 SALAH! i (${iSelesai}) sudah melewati target (${targetLilin}).`);
        await sleep(1500);

        highlightForLine(5);
        printForConsole("[Baris 5] Loop Selesai! Hias kue selesai.");
        statusBox.innerText = `🎉 Kue Ulang Tahun selesai dihias dengan ${targetLilin} lilin!`;

        isRunning = false;
        btnDecorate.disabled = false;
        candleInput.disabled = false;
    }

    function resetForGame() {
        if (isRunning) return;
        candleHolder.innerHTML = "";
        statusBox.innerText = "👨‍🍳 Kue bersih! Siap dihias ulang.";
        consoleOutput.innerHTML = "Menunggu instruksi menghias kue...";
        for (let i = 1; i <= 5; i++) {
            const line = document.getElementById(`code-line-${i}`);
            if (line) line.classList.remove("active");
        }
    }

    btnDecorate.addEventListener("click", startDecoration);
    btnReset.addEventListener("click", resetForGame);
}


/* ==========================================================
   KODE UNTUK PERTEMUAN 3: BREAK (MESIN PERMEN)
   ========================================================== */
if (document.getElementById("btn-start-machine")) {
    const btnStartMachine = document.getElementById("btn-start-machine");
    const btnResetMachine = document.getElementById("btn-reset-machine");
    const beltContainer = document.getElementById("belt-container");
    const basketContainer = document.getElementById("basket-container");
    const bombPositionSelect = document.getElementById("bomb-position");
    const statusBox = document.getElementById("status-box");
    const consoleOutput = document.getElementById("console-output");

    const defaultItems = ["🍬", "🍭", "🍫", "🍬", "🍭", "🍫"];
    let currentBeltItems = [...defaultItems];
    let isRunning = false;

    // Fungsi menggambar item di ban berjalan
    function renderBelt() {
        beltContainer.innerHTML = "";
        const bombIndex = bombPositionSelect.value === "none" ? -1 : parseInt(bombPositionSelect.value) - 1;
        currentBeltItems = [...defaultItems];
        
        if (bombIndex >= 0 && bombIndex < 6) {
            currentBeltItems[bombIndex] = "💣"; // Pasang bom di indeks terpilih
        }

        currentBeltItems.forEach((item, index) => {
            const slot = document.createElement("div");
            slot.className = "slot";
            slot.id = `slot-${index + 1}`;
            slot.setAttribute("data-index", index + 1);
            slot.innerText = item;
            beltContainer.appendChild(slot);
        });
    }

    function printBreakConsole(text) {
        consoleOutput.innerHTML += `> ${text}<br>`;
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
    }

    function highlightBreakLine(lineNum) {
        for (let i = 1; i <= 10; i++) {
            const line = document.getElementById(`code-line-${i}`);
            if (line) line.classList.remove("active");
        }
        const activeLine = document.getElementById(`code-line-${lineNum}`);
        if (activeLine) activeLine.classList.add("active");
    }

    async function startMachineLoop() {
        if (isRunning) return;
        isRunning = true;

        btnStartMachine.disabled = true;
        bombPositionSelect.disabled = true;
        basketContainer.innerHTML = "";
        consoleOutput.innerHTML = "";
        renderBelt(); // Reset ban berjalan agar mulus

        printBreakConsole("Sistem Mesin Aktif... Robot pencapit siap bekerja.");
        await sleep(1000);

        // --- INI MULAI LOOP DENGAN BREAK ---
        for (let i = 1; i <= 6; i++) {
            // [Baris 1] Masuk putaran ke-i
            highlightBreakLine(1);
            statusBox.innerText = `🤖 Menjalankan perulangan ke-${i}...`;
            printBreakConsole(`[Baris 1] Masuk Loop: i = ${i}`);
            await sleep(1200);

            // [Baris 2] Robot memeriksa barang
            highlightBreakLine(2);
            const currentSlot = document.getElementById(`slot-${i}`);
            if (currentSlot) currentSlot.classList.add("active"); // Nyalakan lampu kuning di slot

            let item = currentBeltItems[i - 1];
            statusBox.innerText = `🤖 Robot memeriksa permen ke-${i}: ${item}`;
            printBreakConsole(`[Baris 2] Robot mengecek permen ke-${i} dan melihat: "${item}"`);
            await sleep(1500);

            // [Baris 4] Cek apakah item adalah BOM
            highlightBreakLine(4);
            printBreakConsole(`[Baris 4] Cek kondisi: Apakah item "${item}" == "💣"?`);
            await sleep(1200);

            if (item === "💣") {
                // JIKA MENEMUKAN BOM, KELUAR LOOP PAKSA!
                
                // [Baris 5] Tulis peringatan bahaya bom
                highlightBreakLine(5);
                printBreakConsole(`⚠️ [Baris 5] Peringatan robot: "AWAS ADA BOM! ROBOT BERHENTI!"`);
                statusBox.innerText = `🚨 BAHAYA! Bom terdeteksi di posisi ke-${i}!`;
                await sleep(1500);

                // [Baris 6] Perintah break mematikan loop
                highlightBreakLine(6);
                printBreakConsole(`⛔ [Baris 6] Perintah BREAK aktif! Keluar paksa dari perulangan sekarang!`);
                statusBox.innerText = `💥 BREAK dipicu! Robot langsung mati agar aman.`;
                
                if (currentSlot) currentSlot.classList.remove("active");
                await sleep(2000);
                
                break; // Keluar dari loop saat itu juga!
            }

            // JIKA AMAN (BUKAN BOM)
            printBreakConsole(`👉 Aman! Item bukan bom. Siap diambil.`);
            
            // [Baris 9] Taruh di keranjang
            highlightBreakLine(9);
            statusBox.innerText = `🧺 Menaruh ${item} ke dalam keranjang...`;

            // Buat permen muncul di keranjang
            const basketItem = document.createElement("span");
            basketItem.className = "basket-item";
            basketItem.innerText = item;
            basketContainer.appendChild(basketItem);

            // Kosongkan slot permen di ban berjalan
            if (currentSlot) {
                currentSlot.classList.remove("active");
                currentSlot.classList.add("taken");
                currentSlot.innerText = "💨";
            }

            printBreakConsole(`[Baris 9] Sukses! ${item} dimasukkan ke keranjang.`);
            await sleep(1500);
        }
        // --- AKHIR PERULANGAN FOR ---

        // Bersihkan sorotan kode
        for (let i = 1; i <= 10; i++) {
            const line = document.getElementById(`code-line-${i}`);
            if (line) line.classList.remove("active");
        }

        // Laporan Akhir
        const jumlahDiKeranjang = basketContainer.children.length;
        if (jumlahDiKeranjang === 6) {
            statusBox.innerText = "🎉 Sukses! Semua permen berhasil dikumpulkan dengan aman!";
            printBreakConsole("🏆 Robot selesai mengumpulkan semua barang tanpa hambatan.");
        } else {
            statusBox.innerText = `🛑 Robot mati darurat. Hanya mengumpulkan ${jumlahDiKeranjang} permen.`;
            printBreakConsole(`⚠️ Loop dihentikan paksa (BREAK) karena bahaya bom. Robot selamat!`);
        }

        isRunning = false;
        btnStartMachine.disabled = false;
        bombPositionSelect.disabled = false;
    }

    function resetBreakGame() {
        if (isRunning) return;
        basketContainer.innerHTML = "";
        statusBox.innerText = "🤖 Robot direset! Siap mengulang kembali.";
        consoleOutput.innerHTML = "Menunggu mesin dihidupkan...";
        renderBelt();
        for (let i = 1; i <= 10; i++) {
            const line = document.getElementById(`code-line-${i}`);
            if (line) line.classList.remove("active");
        }
    }

    bombPositionSelect.addEventListener("change", renderBelt);
    btnStartMachine.addEventListener("click", startMachineLoop);
    btnResetMachine.addEventListener("click", resetBreakGame);

    renderBelt(); // Jalankan pertama kali saat masuk halaman
}
