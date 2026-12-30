// =====================================================
// MATERI : NESTED LOOPING (LOOP DI DALAM LOOP)
// Project: Cap Batik
// =====================================================


// -----------------------------------------------------
// BAGIAN 1: KODE UTAMA (ini yang kita pelajari)
// Berjalan saat tombol "Mulai mencap" diklik.
// -----------------------------------------------------

async function mulaiMencap() {

    // Ambil angka dari halaman web, lalu siapkan kain kosong
    let jumlahBaris = Number(ambil("jumlahBaris").value);
    let jumlahKolom = Number(ambil("jumlahKolom").value);
    let jumlahCap = 0;

    siapkanKain();
    kunciTombol(true);

    // LOOP LUAR: mengurus baris
    for (let baris = 1; baris <= jumlahBaris; baris++) {

        barisBaru(baris);

        // LOOP DALAM: mengurus cap di baris ini.
        // Loop ini harus selesai dulu, baru loop luar maju.
        for (let kolom = 1; kolom <= jumlahKolom; kolom++) {

            cap(kolom);
            jumlahCap++;          // hitungan cap bertambah 1

            await tunggu(400);    // berhenti sebentar supaya terlihat mata
        }
    }

    ambil("hasil").textContent = "Selesai! Ada " + jumlahCap + " cap di kain.";
    kunciTombol(false);
}


// -----------------------------------------------------
// BAGIAN 2: PERINTAH BANTUAN
// Dipakai oleh kode utama di atas untuk menggambar.
// Tidak perlu dihafal.
// -----------------------------------------------------

// Mengambil satu bagian halaman berdasarkan id-nya
function ambil(id) {
    return document.getElementById(id);
}

// Berhenti sebentar. 1000 = 1 detik
function tunggu(waktu) {
    return new Promise(function (lanjut) {
        setTimeout(lanjut, waktu);
    });
}

// Membuat satu baris kosong di kain, dengan nomor baris di kiri
function barisBaru(baris) {
    let barisKain = document.createElement("div");
    barisKain.className = "baris";
    barisKain.innerHTML = "<b>" + baris + "</b>";
    ambil("kain").append(barisKain);

    ambil("nilaiBaris").textContent = baris;
}

// Menekan satu cap di baris yang paling bawah
function cap(kolom) {
    let gambarCap = document.createElement("span");
    gambarCap.className = "cap";
    gambarCap.textContent = kolom;
    ambil("kain").lastElementChild.append(gambarCap);

    ambil("nilaiKolom").textContent = kolom;
}

// Mengosongkan kain dan isi variabel di layar
function siapkanKain() {
    ambil("kain").innerHTML = "";
    ambil("hasil").textContent = "Kain masih kosong.";
    ambil("nilaiBaris").textContent = "-";
    ambil("nilaiKolom").textContent = "-";
}

// Mengunci tombol dan penggeser selama komputer sedang mencap
function kunciTombol(terkunci) {
    ambil("tombol").disabled = terkunci;
    ambil("jumlahBaris").disabled = terkunci;
    ambil("jumlahKolom").disabled = terkunci;
    if (terkunci) {
        ambil("hasil").textContent = "Sedang mencap...";
    }
}

// Saat penggeser digerakkan, angka di halaman ikut berubah
function tampilkanAngka() {
    ambil("angkaBaris").textContent = ambil("jumlahBaris").value;
    ambil("kodeBaris").textContent = ambil("jumlahBaris").value;
    ambil("angkaKolom").textContent = ambil("jumlahKolom").value;
    ambil("kodeKolom").textContent = ambil("jumlahKolom").value;
    siapkanKain();
}

ambil("jumlahBaris").addEventListener("input", tampilkanAngka);
ambil("jumlahKolom").addEventListener("input", tampilkanAngka);
tampilkanAngka();
