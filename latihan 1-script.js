/* script.js - Final Version */

// Menunggu halaman selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Informasi di console
    console.log('=================================');
    console.log('Website by: Salsabila Azahra Iqlima Puteri');
    console.log('=================================');
    
    // 2. Menampilkan waktu kunjungan
    var waktuKunjungan = new Date();
    var waktuString = waktuKunjungan.toLocaleDateString('id-ID', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    console.log('Anda mengunjungi website ini pada: ' + waktuString);
    
    // 3. Konfirmasi untuk link internal (opsional)
    var semuaLink = document.querySelectorAll('a');
    for (var i = 0; i < semuaLink.length; i++) {
        var linkTujuan = semuaLink[i].getAttribute('href');
        
        // Untuk link internal yang bukan kembali ke menu dan bukan email
        if (linkTujuan && linkTujuan.endsWith('.html') && 
            linkTujuan !== 'LATIHAN 1.HTML' && 
            !linkTujuan.includes('mail.google.com')) {
            
            semuaLink[i].addEventListener('click', function(e) {
                var tujuan = this.getAttribute('href');
                var konfirmasi = confirm('Anda akan pindah ke halaman ' + tujuan + '. Lanjutkan?');
                if (!konfirmasi) {
                    e.preventDefault();
                }
            });
        }
    }
    
    // 4. Link eksternal terbuka di tab baru
    var linkEksternal = document.querySelectorAll('a[href^="http"]');
    for (var j = 0; j < linkEksternal.length; j++) {
        if (!linkEksternal[j].getAttribute('href').includes('mail.google.com') &&
            !linkEksternal[j].getAttribute('href').includes('LATIHAN 1.HTML')) {
            linkEksternal[j].setAttribute('target', '_blank');
        }
    }
    
    // 5. Memastikan semua gambar punya alt text
    var semuaGambar = document.querySelectorAll('img');
    for (var k = 0; k < semuaGambar.length; k++) {
        if (!semuaGambar[k].hasAttribute('alt') || semuaGambar[k].getAttribute('alt') === '') {
            semuaGambar[k].setAttribute('alt', 'Gambar tidak tersedia');
        }
    }
    
    // 6. Efek hover untuk gambar (via CSS sudah ada, ini tambahan)
    var gambar = document.querySelectorAll('img');
    for (var m = 0; m < gambar.length; m++) {
        gambar[m].style.transition = 'opacity 0.3s ease';
    }
    
    // 7. Validasi video
    var videoElement = document.getElementById('videoku');
    if (videoElement) {
        console.log('Video siap diputar');
        
        videoElement.addEventListener('error', function() {
            console.log('Error: Video tidak dapat dimuat');
            alert('Video tidak dapat dimuat. Pastikan file video tersedia.');
        });
    }
    
    // 8. Menambahkan tooltip otomatis untuk gambar tanpa title
    for (var n = 0; n < semuaGambar.length; n++) {
        if (!semuaGambar[n].hasAttribute('title')) {
            semuaGambar[n].setAttribute('title', semuaGambar[n].getAttribute('alt') || 'Gambar');
        }
    }
    
    console.log('Selamat datang in website pribadi Salsabila!');
});

// Fungsi untuk video (jika tombol di gallery bermasalah)
function kontrolVideo(aksi) {
    var video = document.getElementById('videoku');
    if (video) {
        if (aksi === 'play') {
            video.play();
        } else if (aksi === 'pause') {
            video.pause();
        } else if (aksi === 'stop') {
            video.pause();
            video.currentTime = 0;
        }
    }
}

// Fungsi tekanPause sudah ada di gallery.html, ini sebagai cadangan
if (typeof tekanPause === 'undefined') {
    window.tekanPause = function() {
        var video = document.getElementById('videoku');
        if (video) {
            if (video.paused) {
                video.play();
            } else {
                video.pause();
            }
        }
    };
}