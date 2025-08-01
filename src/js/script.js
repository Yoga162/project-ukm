const darkModeToggle = document.getElementById('dark-mode-toggle');
const darkIcon = document.getElementById('dark-icon');
const lightIcon = document.getElementById('light-icon');
const html = document.documentElement;

// Fungsi untuk mengupdate ikon berdasarkan mode
function updateIcons(isDark) {
    if (isDark) {
        darkIcon.classList.add('hidden');
        lightIcon.classList.remove('hidden');
    } else {
        darkIcon.classList.remove('hidden');
        lightIcon.classList.add('hidden');
    }
}

// Cek preferensi saat pertama load
function checkDarkModePreference() {
    const savedPreference = localStorage.getItem('darkMode');
    const systemPreference = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Jika ada preferensi tersimpan
    if (savedPreference !== null) {
        const isDark = savedPreference === 'true';
        html.classList.toggle('dark', isDark);
        updateIcons(isDark);
    } 
    // Jika tidak ada preferensi tersimpan, gunakan preferensi sistem
    else if (systemPreference) {
        html.classList.add('dark');
        updateIcons(true);
    } else {
        html.classList.remove('dark');
        updateIcons(false);
    }
}

// Panggil fungsi pengecekan saat pertama load
checkDarkModePreference();

// Event listener untuk toggle
darkModeToggle.addEventListener('click', () => {
    const isDark = html.classList.toggle('dark');
    updateIcons(isDark);
    
    // Simpan preferensi pengguna
    localStorage.setItem('darkMode', isDark);
});
// Mobile menu script
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
    
mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Script WA send
document.addEventListener('DOMContentLoaded', function() {
    const waBtn = document.getElementById('wa-send');
    if (waBtn) {
        waBtn.addEventListener('click', function() {
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            const text = encodeURIComponent(`Halo, saya ${name} (${email}) ingin bertanya: ${message}`);
            const waUrl = `https://wa.me/6283116156690?text=${text}`;
            window.open(waUrl, '_blank');
        });
    }
});