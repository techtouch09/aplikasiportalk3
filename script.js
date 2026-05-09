// Data berita default (jika kosong)
let newsData = JSON.parse(localStorage.getItem('newsData')) || [
    {
        title: "Pentingnya Sertifikasi AK3U",
        content: "Sertifikasi AK3U merupakan kewajiban bagi perusahaan sesuai regulasi...",
        image: "https://images.unsplash.com/photo-1581092921461-eab62e92c859?w=500"
    }
];

// Cek status login saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
    checkLoginStatus();
    renderNews();
});

function showSection(id) {
    const sections = ['home', 'login-section', 'admin-section'];
    sections.forEach(s => {
        document.getElementById(s).classList.add('hidden');
    });
    document.getElementById(id).classList.remove('hidden');
}

// Fungsi Login Sederhana
function login() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === 'admin' && pass === '123') {
        localStorage.setItem('isLoggedIn', 'true');
        checkLoginStatus();
        showSection('admin-section');
    } else {
        alert("Login Gagal! Gunakan admin/123");
    }
}

function checkLoginStatus() {
    const loggedIn = localStorage.getItem('isLoggedIn');
    if (loggedIn === 'true') {
        document.getElementById('nav-login').classList.add('hidden');
        document.getElementById('nav-admin').classList.remove('hidden');
        document.getElementById('nav-logout').classList.remove('hidden');
    } else {
        document.getElementById('nav-login').classList.remove('hidden');
        document.getElementById('nav-admin').classList.add('hidden');
        document.getElementById('nav-logout').classList.add('hidden');
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    location.reload(); // Refresh ke home
}

// Fungsi Simpan Berita
function saveNews() {
    const title = document.getElementById('news-title').value;
    const content = document.getElementById('news-content').value;
    const image = document.getElementById('news-image').value || "https://via.placeholder.com/500x300?text=K3+Safety";

    if (title && content) {
        const newEntry = { title, content, image };
        newsData.unshift(newEntry); // Tambah ke awal array
        localStorage.setItem('newsData', JSON.stringify(newsData));
        
        alert("Berita berhasil disimpan!");
        
        // Reset Form & pindah ke Home
        document.getElementById('news-title').value = '';
        document.getElementById('news-content').value = '';
        renderNews();
        showSection('home');
    } else {
        alert("Harap isi judul dan konten berita.");
    }
}

// Menampilkan Berita di Beranda
function renderNews() {
    const container = document.getElementById('news-container');
    container.innerHTML = '';

    newsData.forEach(item => {
        const card = `
            <div class="news-card">
                <img src="${item.image}" alt="K3 Image">
                <div class="news-card-content">
                    <h3>${item.title}</h3>
                    <p>${item.content.substring(0, 100)}...</p>
                    <small style="color: var(--primary-color)">Baca Selengkapnya</small>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}