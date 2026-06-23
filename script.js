// Inisialisasi library animasi AOS (Animate On Scroll)
document.addEventListener("DOMContentLoaded", function () {
    AOS.init({
        once: false, // Animasi akan berulang setiap kali di-scroll ke atas/bawah
        mirror: true,
        duration: 800 // Durasi efek animasi standar (milidetik)
    });
});

// Animasi interaktif tambahan untuk efek perubahan warna Navbar saat di-scroll
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.backgroundColor = '#ffffff';
        nav.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    } else {
        nav.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
    }
});