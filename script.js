document.addEventListener('DOMContentLoaded', function() {
    const tombolTambah = document.getElementById('tombol-tambah');
    const modalCatatan = document.getElementById('modal-catatan');
    const tutupModal = document.querySelector('.tutup-modal');
    const isiCatatan = document.getElementById('isi-catatan');
    const simpanCatatan = document.getElementById('simpan-catatan');
    const batalCatatan = document.getElementById('batal-catatan');
    const daftarCatatan = document.getElementById('daftar-catatan');

    let indexEdit = null; // <--- variabel untuk menandai catatan yang sedang diedit

    // Fungsi untuk menampilkan modal
    function tampilkanModal() {
        modalCatatan.style.display = "block";
    }

    // Fungsi untuk menyembunyikan modal
    function sembunyikanModal() {
        modalCatatan.style.display = "none";
        isiCatatan.value = ''; // Kosongkan textarea
        indexEdit = null; // Reset mode edit
    }

    // Fungsi untuk menampilkan catatan
    function tampilkanCatatan() {
        daftarCatatan.innerHTML = ''; // Kosongkan daftar catatan
        let catatan = JSON.parse(localStorage.getItem('catatan')) || [];

        catatan.forEach(function(item, index) {
            const divCatatan = document.createElement('div');
            divCatatan.classList.add('catatan');
            divCatatan.innerHTML = `
                <h3>Catatan ${index + 1}</h3>
                <p>${item}</p>
                <button class="tombol-edit" data-index="${index}">Edit</button>
                <button class="tombol-hapus" data-index="${index}">Hapus</button>
            `;
            daftarCatatan.appendChild(divCatatan);
        });

        // Event listener untuk tombol hapus
        const tombolHapus = document.querySelectorAll('.tombol-hapus');
        tombolHapus.forEach(function(tombol) {
            tombol.addEventListener('click', function() {
                const index = this.dataset.index;
                hapusCatatan(index);
            });
        });

        // Event listener untuk tombol edit
        const tombolEdit = document.querySelectorAll('.tombol-edit');
        tombolEdit.forEach(function(tombol) {
            tombol.addEventListener('click', function() {
                const index = this.dataset.index;
                editCatatan(index);
            });
        });
    }

    // Fungsi untuk menyimpan catatan (baik tambah maupun edit)
    function simpan() {
        const teksCatatan = isiCatatan.value.trim();
        if (!teksCatatan) {
            alert('Catatan tidak boleh kosong!');
            return;
        }

        let catatan = JSON.parse(localStorage.getItem('catatan')) || [];

        if (indexEdit !== null) {
            // Jika sedang edit
            catatan[indexEdit] = teksCatatan;
            indexEdit = null;
        } else {
            // Jika tambah catatan baru
            catatan.push(teksCatatan);
        }

        localStorage.setItem('catatan', JSON.stringify(catatan));
        tampilkanCatatan();
        sembunyikanModal();
    }

    // Fungsi untuk menghapus catatan
    function hapusCatatan(index) {
        if (confirm('Yakin ingin menghapus catatan ini?')) {
            let catatan = JSON.parse(localStorage.getItem('catatan')) || [];
            catatan.splice(index, 1);
            localStorage.setItem('catatan', JSON.stringify(catatan));
            tampilkanCatatan();
        }
    }

    // 🔴 Fungsi baru: edit catatan
    function editCatatan(index) {
        let catatan = JSON.parse(localStorage.getItem('catatan')) || [];
        isiCatatan.value = catatan[index];
        indexEdit = index; // Simpan index yang sedang diedit
        tampilkanModal();
    }

    // Event listener utama
    tombolTambah.addEventListener('click', tampilkanModal);
    tutupModal.addEventListener('click', sembunyikanModal);
    simpanCatatan.addEventListener('click', simpan);
    batalCatatan.addEventListener('click', sembunyikanModal);

    // Tampilkan catatan saat halaman dimuat
    tampilkanCatatan();
});
