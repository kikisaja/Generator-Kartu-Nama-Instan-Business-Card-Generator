// --- 1. SELEKSI ELEMEN DOM INPUT (FORMULIR) ---
const elInNama = document.getElementById("in-nama");
const elInJabatan = document.getElementById("in-jabatan");
const elInEmail = document.getElementById("in-email");
const elInTelepon = document.getElementById("in-telepon");
const elSelectTema = document.getElementById("select-tema");
const btnCetak = document.getElementById("btn-print");

// --- 2. SELEKSI ELEMEN DOM TARGET TAMPILAN (KARTU KANVAS) ---
const elCardBox = document.getElementById("business-card");
const elCardNama = document.getElementById("card-nama");
const elCardJabatan = document.getElementById("card-jabatan");
const elCardEmail = document.getElementById("card-email");
const elCardTelepon = document.getElementById("card-telepon");

// --- 3. FUNGSI LOGIKA UTAMA ---

// A. Fungsi Sinkronisasi Data Binding Real-time
function sinkronDataKeKartu() {
    // Ambil isi teks input formulir, pasang pengaman bawaan jika kolom dikosongkan sengaja
    elCardNama.innerText = elInNama.value.trim() !== "" ? elInNama.value : "Nama Lengkap Anda";
    elCardJabatan.innerText = elInJabatan.value.trim() !== "" ? elInJabatan.value : "Jabatan / Profesi";
    elCardEmail.innerText = elInEmail.value.trim() !== "" ? elInEmail.value : "email@domain.com";
    elCardTelepon.innerText = elInTelepon.value.trim() !== "" ? elInTelepon.value : "-";
}

// B. Fungsi Mengganti Kelas Tema Warna Kartu Nama
function gantiTemaWarnaKartu() {
    // Bersihkan seluruh daftar varian kelas tema lama agar warna tidak bertumpuk bercampur
    elCardBox.classList.remove("tema-pink", "tema-blue", "tema-yellow", "tema-purple");
    
    // Pasang kelas tema baru yang sedang dipilih user pada dropdown
    const temaTerpilih = elSelectTema.value;
    elCardBox.classList.add(temaTerpilih);
}

// C. Fungsi Mencetak Kartu Nama Menggunakan Dialog Print Browser Bawaan
function picuCetakDokumen() {
    // Memanggil jendela cetak bawaan sistem operasi komputer
    window.print();
}

// --- 4. BINDING EVENT LISTENERS ---
// Menggunakan event 'input' agar pembaruan data berjalan seketika saat tombol keyboard diketuk
elInNama.addEventListener("input", sinkronDataKeKartu);
elInJabatan.addEventListener("input", sinkronDataKeKartu);
elInEmail.addEventListener("input", sinkronDataKeKartu);
elInTelepon.addEventListener("input", sinkronDataKeKartu);

// Menggunakan event 'change' untuk menangani elemen pilihan dropdown select
elSelectTema.addEventListener("change", gantiTemaWarnaKartu);

// Listener Tombol Cetak Dokumen
document.getElementById("btn-cetak").addEventListener("click", picuCetakDokumen);
