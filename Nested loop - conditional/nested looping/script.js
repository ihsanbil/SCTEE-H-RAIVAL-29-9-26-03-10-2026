// NESTED LOOP = loop di dalam loop
//
// Loop luar  -> pindah baris
// Loop dalam -> mencap di baris itu
//
// Loop dalam harus selesai dulu, baru pindah baris.


// function = kumpulan perintah. Ini berjalan saat tombol diklik
async function mulaiMencap() {

    // let = membuat kotak untuk menyimpan sesuatu
    // getElementById = mencari kotak di halaman web
    let kain = document.getElementById("kain");
    let tombol = document.getElementById("tombol");
    let hasil = document.getElementById("hasil");

    // Number = mengubah tulisan menjadi angka
    let jumlahBaris = Number(document.getElementById("jumlahBaris").value);
    let jumlahKolom = Number(document.getElementById("jumlahKolom").value);

    let jumlahCap = 0;         // belum ada cap
    kain.innerHTML = "";       // kosongkan kain
    hasil.innerHTML = "";      // kosongkan tulisan hasil
    tombol.disabled = true;    // kunci tombol

    // LOOP LUAR: baris 1, 2, 3, ...
    for (let baris = 1; baris <= jumlahBaris; baris++) {

        // Tulis nomor baris
        kain.innerHTML += "<b>" + baris + "</b>";

        // LOOP DALAM: cap 1, 2, 3, ... (mulai lagi dari 1 di setiap baris)
        for (let kolom = 1; kolom <= jumlahKolom; kolom++) {

            // Tekan satu cap di kain
            kain.innerHTML += "<span>" + kolom + "</span>";

            // Hitungan cap tambah 1
            jumlahCap++;

            // Tunggu sebentar supaya terlihat
            await tunggu();
        }

        // Satu baris selesai, pindah ke bawah
        kain.innerHTML += "<br>";
    }

    hasil.innerHTML = "Selesai! Ada " + jumlahCap + " cap.";
    tombol.disabled = false;   // buka kunci tombol
}


// Perintah untuk menunggu. 1000 = 1 detik
function tunggu() {
    return new Promise(lanjut => setTimeout(lanjut, 400));
}


// COBA:
// 1. Buat 4 baris isi 6 cap. Tebak dulu, ada berapa cap?
// 2. Ganti "kolom <= jumlahKolom" menjadi "kolom <= baris".
//    Bentuk apa yang muncul?
