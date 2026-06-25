// =====================
// STICKY NAVBAR AKTIF
// =====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function updateNavAktif() {
    const scrollY = window.scrollY;
    const navbarHeight = document.querySelector('.navbar').offsetHeight;

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - navbarHeight - 10;
        const sectionBottom = sectionTop + section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionBottom) {
            navLinks.forEach(function (link) {
                link.classList.remove('aktif');
                if (link.getAttribute('href') === '#' + id) {
                    link.classList.add('aktif');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateNavAktif);
updateNavAktif();

// Klik navbar langsung aktif
navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        navLinks.forEach(function (l) { l.classList.remove('aktif'); });
        this.classList.add('aktif');
    });
});


// =====================
// TOMBOL TAMBAH
// =====================
const tombolTambah = document.querySelectorAll('.btn-add');

tombolTambah.forEach(function (btn) {
    btn.addEventListener('click', function () {
        if (this.disabled) return;

        this.textContent = '✅ Ditambahkan!';
        this.style.background = '#ff8c42';
        this.style.color = 'white';
        this.disabled = true;

        const tombolIni = this;
        setTimeout(function () {
            tombolIni.textContent = '+ Tambah';
            tombolIni.style.background = '';
            tombolIni.style.color = '';
            tombolIni.disabled = false;
        }, 2000);
    });
});


// =====================
// FORM KONTAK
// =====================
const formKontak = document.getElementById('form-kontak');
const pesanSukses = document.getElementById('pesan-sukses');

formKontak.addEventListener('submit', function (e) {
    e.preventDefault();
    pesanSukses.removeAttribute('hidden');
    formKontak.reset();

    setTimeout(function () {
        pesanSukses.setAttribute('hidden', '');
    }, 4000);
});
