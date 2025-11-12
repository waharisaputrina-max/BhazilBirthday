// Fungsi untuk memeriksa tanggal jadian
function checkDate() {
    const inputDate = document.getElementById('anniversaryDate').value;
    const correctDate = '2025-07-27'; // Tanggal jadian: 27 Juli 2025
    if (inputDate === correctDate) {
        document.getElementById('page1').classList.add('hidden');
        document.getElementById('page2').classList.remove('hidden');
        createHearts();
    } else {
        alert('The Date is incorret, try again! 😊');
    }
}

// Fungsi untuk menampilkan konten di page3
function showContent(type) {
    document.getElementById('page2').classList.add('hidden');
    document.getElementById('page3').classList.remove('hidden');
    const contentDiv = document.getElementById('content');
    if (type === 'letter') {
        contentDiv.innerHTML = `
            <div class="letter-content">
                <h2>Love Letter For U</h2>
                <p>Hai babe, Happy 23rd birthday!!! You are the light of my life. Thank u for all the love you've given me. I love uuu more than anything. May this year be filled with happines and love . 💕</p>
                <button class="back-btn" onclick="goBack()">Back</button>
            </div>
        `;
    } else if (type === 'song') {
        contentDiv.innerHTML = `
            <h2>Song For U</h2>
            <iframe width="560" height="315" src="https://youtu.be/RPvhItA3lIM?si=28M5LP4ts5NSLSCq" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            <p>Every time i hear this, i always think of u</p>
            <button class="back-btn" onclick="goBack()">Back</button>
        `;
    } else if (type === 'photo') {
        contentDiv.innerHTML = `
            <h2>Your Photos</h2>
            <div class="photo-gallery">
                <div class="photo-frame">
                    <img src="https://drive.google.com/file/d/1YbnBCwsJH0FTV6G5e07ZL2vvlNPj13jB/view?usp=drive_link" alt="Foto Kita 1">
                </div>
                <div class="photo-frame">
                    <img src="https://via.placeholder.com/300x200?text=Foto+2" alt="Foto Kita 2">
                </div>
                <div class="photo-frame">
                    <img src="https://via.placeholder.com/300x200?text=Foto+3" alt="Foto Kita 3">
                </div>
                <div class="photo-frame">
                    <img src="https://via.placeholder.com/300x200?text=Foto+4" alt="Foto Kita 4">
                </div>
            </div>
            <p>My favorite of uuuu</p>
            <button class="back-btn" onclick="goBack()">Back</button>
        `;
    }
}

// Fungsi untuk kembali ke page2
function goBack() {
    document.getElementById('page3').classList.add('hidden');
    document.getElementById('page2').classList.remove('hidden');
}

// Fungsi untuk membuat animasi hati
function createHearts() {
    const heartsContainer = document.getElementById('hearts');
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 6 + 's';
        heartsContainer.appendChild(heart);
    }
}