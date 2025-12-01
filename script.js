// 1. Gerekli HTML Elementlerini Seçme
const wordDisplay = document.getElementById('word-display');
const startButton = document.getElementById('start-button');
const pauseResumeButton = document.getElementById('pause-resume-button');
const textInput = document.getElementById('text-input');
const speedSlider = document.getElementById('speed-slider');
const wpmDisplay = document.getElementById('wpm-display');
const fontSizeSlider = document.getElementById('font-size-slider');
const fontSizeDisplay = document.getElementById('font-size-display');
const bgColorPicker = document.getElementById('bg-color-picker');
const textColorPicker = document.getElementById('text-color-picker');
const root = document.documentElement; // CSS değişkenleri için

// 2. Global Değişkenler
let words = [];             // Okunacak kelimelerin listesi
let wordIndex = 0;          // Şu anki kelimenin indeksi
let isRunning = false;      // Okuma sürecinin çalışıp çalışmadığı
let intervalId = null;      // setInterval ID'si (durdurmak için gerekli)
let currentSpeed = 300;     // Varsayılan Hız (WPM)
let currentInterval = 0;    // Hesaplanan milisaniye cinsinden aralık

// 3. Fonksiyonlar

// WPM'den Milisaniye cinsinden Aralığı Hesaplama
function calculateInterval(wpm) {
    // 60 saniye (60000 ms) / WPM
    return 60000 / wpm;
}

// Kelimeleri Ekranda Gösteren Ana Fonksiyon
function displayNextWord() {
    if (!isRunning || words.length === 0) {
        return;
    }

    // Kelimeler bittiyse
    if (wordIndex >= words.length) {
        wordDisplay.textContent = "Bitti!";
        stopReading();
        return;
    }

    // Kelimeyi ekrana yaz ve indeksi artır
    wordDisplay.textContent = words[wordIndex];
    wordIndex++;
}

// Okuma Sürecini Başlatma
function startReading() {
    // 1. Metni Hazırla
    const rawText = textInput.value.trim();
    if (!rawText) {
        alert("Lütfen pratik yapmak istediğiniz metni Ayarlar sekmesine girin!");
        return;
    }

    // Metni kelimelere böl (boşluklara göre)
    words = rawText.split(/\s+/).filter(word => word.length > 0);
    wordIndex = 0;
    
    if (words.length === 0) {
        alert("Geçerli kelime bulunamadı.");
        return;
    }
    
    // 2. Hızı Hesapla
    currentSpeed = parseInt(speedSlider.value, 10);
    currentInterval = calculateInterval(currentSpeed);
    
    // 3. Başlat
    isRunning = true;
    startButton.style.display = 'none'; // Başlat butonunu gizle
    pauseResumeButton.textContent = 'Durdur'; // Duraklatma butonunu hazırla
    
    // Önce ilk kelimeyi göster, sonra aralıklarla devam et
    displayNextWord(); 
    
    // Mevcut interval varsa temizle
    if (intervalId) {
        clearInterval(intervalId);
    }
    
    // Yeni intervali kur
    intervalId = setInterval(displayNextWord, currentInterval);
}

// Okuma Sürecini Durdurma (Pause)
function pauseReading() {
    clearInterval(intervalId);
    isRunning = false;
    pauseResumeButton.textContent = 'Devam Et';
}

// Okuma Sürecini Tamamen Bitirme (Reset)
function stopReading() {
    clearInterval(intervalId);
    isRunning = false;
    wordDisplay.textContent = "Tekrar Başlamak İçin Başlat'a basın.";
    startButton.style.display = 'block'; // Başlat butonunu tekrar göster
    pauseResumeButton.textContent = 'Durdur';
}

// 4. Olay Dinleyicileri (Event Listeners)

// Başlatma Butonu
startButton.addEventListener('click', startReading);

// Duraklatma/Devam Etme Butonu
pauseResumeButton.addEventListener('click', () => {
    if (isRunning) {
        pauseReading();
    } else if (words.length > 0 && wordIndex < words.length) {
        // Devam et
        startReading();
        pauseResumeButton.textContent = 'Durdur';
    } else {
        // Henüz başlamadıysa veya bittiyse
        startReading();
    }
});

// Hız Kaydırıcısı (Slider)
speedSlider.addEventListener('input', (e) => {
    const newSpeed = parseInt(e.target.value, 10);
    wpmDisplay.textContent = newSpeed; // Hızı ayarlar panelinde göster
    
    // Eğer çalışıyorsa, hızı hemen güncelle
    if (isRunning) {
        pauseReading(); // Önce durdur
        currentInterval = calculateInterval(newSpeed); // Yeni aralığı hesapla
        intervalId = setInterval(displayNextWord, currentInterval); // Yeniden başlat
        isRunning = true; // Çalışıyor olarak işaretle
        pauseResumeButton.textContent = 'Durdur'; // Buton metnini koru
    }
});

// Font Büyüklüğü Kaydırıcısı (Slider)
fontSizeSlider.addEventListener('input', (e) => {
    const newSize = parseInt(e.target.value, 10);
    fontSizeDisplay.textContent = newSize;
    wordDisplay.style.fontSize = `${newSize}px`; // Yazı boyutunu dinamik olarak değiştir
});

// Arka Plan Rengi Seçicisi
bgColorPicker.addEventListener('input', (e) => {
    root.style.setProperty('--bg-color', e.target.value);
    document.body.style.backgroundColor = e.target.value; // Body arka planını da güncelle
});

// Yazı Rengi Seçicisi
textColorPicker.addEventListener('input', (e) => {
    root.style.setProperty('--text-color', e.target.value);
    wordDisplay.style.color = e.target.value; // Sadece okunan kelimenin rengini değiştir
});


// 5. Başlangıç Durumu
// Sayfa yüklendiğinde varsayılan font boyutunu uygula
wordDisplay.style.fontSize = `${fontSizeSlider.value}px`;