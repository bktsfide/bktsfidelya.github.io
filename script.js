
// Dil ve Mesaj Verileri
let aktifDil = 'tr';
let aktifTemaIndex = 0;
const temalar = ['tema-pembe', 'tema-matrix', 'tema-cyberpunk'];

const mesajlar = {
  tr: {
    karsilama: "Merhaba! Ben FideBot 🤖 Fidelya Bektaş'ın interaktif portfolyosuna hoş geldin! İstersen 'Sesli Dinle' butonuna basarak beni dinleyebilir, temayı değiştirebilir veya aşağıdaki sekmelerden projeleri inceleyebilirsin.",
    deneyim: "> 2021-2024 yılları arasında .NET ve Spring Boot ekosistemlerinde ölçeklenebilir RESTful API, Clean Architecture, SOLID ve Redis önbellekleme çözümleri geliştirdim.",
    teknoloji: "> Diller: C#, Python, Java, SQL, JS (ES6+) | Araçlar: Docker, RabbitMQ, PostgreSQL, MSSQL, Redis, MinIO, Git.",
    veri: "> Marmara Üniversitesi & YÖK Veri Analizi Okulu (Yapay Zekâ ve Makine Öğrenmesi) programında veri işleme ve analitik sistemler üzerine uzmanlaşıyorum.",
    iletisim: "> Konum: Kocaeli, Türkiye | E-posta: bktsfidelya41@gmail.com | GitHub: https://github.com"
  },
  en: {
    karsilama: "Hello! I'm FideBot 🤖 Welcome to Fidelya Bektaş's interactive portfolio! Click 'Listen' to hear me speak, switch themes, or explore the projects using the menu below.",
    deneyim: "> Between 2021-2024, designed scalable RESTful APIs, Clean Architecture, SOLID principles, and Redis caching solutions in .NET and Spring Boot.",
    teknoloji: "> Languages: C#, Python, Java, SQL, JS (ES6+) | Tools: Docker, RabbitMQ, PostgreSQL, MSSQL, Redis, MinIO, Git.",
    veri: "> Specializing in data processing and machine learning systems at Marmara University & YÖK Data Analysis School.",
    iletisim: "> Location: Kocaeli, Türkiye | Email: bktsfidelya41@gmail.com | GitHub: https://github.com"
  }
};

let harfIndex = 0;
let daktiloTimer;

// Daktilo Efekti
function daktiloYaz(metin, elementId) {
  const hedef = document.getElementById(elementId);
  if (!hedef) return;
  clearInterval(daktiloTimer);
  hedef.innerHTML = "";
  harfIndex = 0;

  daktiloTimer = setInterval(() => {
    if (harfIndex < metin.length) {
      hedef.innerHTML += metin.charAt(harfIndex);
      harfIndex++;
    } else {
      clearInterval(daktiloTimer);
    }
  }, 22);
}

// Türkçe / İngilizce Sesli Anlatım (Web Speech API)
function sesliAnlat() {
  if (!('speechSynthesis' in window)) {
    alert("Tarayıcınız sesli okuma özelliğini desteklemiyor.");
    return;
  }
  window.speechSynthesis.cancel();
  const metin = mesajlar[aktifDil].karsilama.replace('🤖', '');
  const konusma = new SpeechSynthesisUtterance(metin);
  konusma.lang = aktifDil === 'tr' ? 'tr-TR' : 'en-US';
  konusma.rate = 1.0;

  const botAvatar = document.getElementById('bot-ifade');
  if (botAvatar) botAvatar.innerText = '🗣️';

  konusma.onend = () => {
    if (botAvatar) botAvatar.innerText = '👾';
  };

  window.speechSynthesis.speak(konusma);
}

function sesiDurdur() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const botAvatar = document.getElementById('bot-ifade');
    if (botAvatar) botAvatar.innerText = '👾';
  }
}

// Sekme Açma ve Dinamik Karakter İfadesi
function sekmeAc(bolumId) {
  sesiDurdur();
  const tumPencereler = document.querySelectorAll('.pencere');
  tumPencereler.forEach(p => {
    p.style.display = 'none';
    p.style.transform = 'translate(0px, 0px)'; // Yeni sekme açılınca merkeze sıfırla
  });

  const secilen = document.getElementById(bolumId);
  if (secilen) {
    secilen.style.display = 'block';
  }

  const botAvatar = document.getElementById('bot-ifade');
  if (bolumId === 'hologram-alan') {
    if (botAvatar) botAvatar.innerText = '👾';
    daktiloYaz(mesajlar[aktifDil].karsilama, 'hologram-metin');
  }
}

// Tema Değiştirici (Pembe -> Matrix -> Cyberpunk)
function temaDegistir() {
  document.body.classList.remove(temalar[aktifTemaIndex]);
  aktifTemaIndex = (aktifTemaIndex + 1) % temalar.length;
  document.body.classList.add(temalar[aktifTemaIndex]);
}

// Çift Dil Geçişi (TR <-> EN)
function dilDegistir() {
  sesiDurdur();
  aktifDil = aktifDil === 'tr' ? 'en' : 'tr';
  document.getElementById('dil-btn').innerText = aktifDil === 'tr' ? '🌐 EN' : '🌐 TR';

  document.querySelectorAll('[data-tr]').forEach(el => {
    el.innerText = el.getAttribute(`data-${aktifDil}`);
  });

  daktiloYaz(mesajlar[aktifDil].karsilama, 'hologram-metin');
}

// Terminal Komutları
function mesajGoster(secim) {
  const ekran = document.getElementById('ekran-yazisi');
  if (ekran && mesajlar[aktifDil][secim]) {
    ekran.innerText = mesajlar[aktifDil][secim];
  }
}

// Pencereleri Fare ile Sürükleme (Drag & Drop)
function suruklemeyiBaslat() {
  document.querySelectorAll('.pencere').forEach(pencere => {
    const tutamac = pencere.querySelector('.surukle-tutamac');
    if (!tutamac) return;

    let surukleniyor = false;
    let baslangicX = 0, baslangicY = 0;
    let mevcutX = 0, mevcutY = 0;

    tutamac.addEventListener('mousedown', (e) => {
      if (e.target.classList.contains('kapat-btn')) return;
      surukleniyor = true;
      baslangicX = e.clientX - mevcutX;
      baslangicY = e.clientY - mevcutY;
    });

    window.addEventListener('mousemove', (e) => {
      if (!surukleniyor) return;
      mevcutX = e.clientX - baslangicX;
      mevcutY = e.clientY - baslangicY;
      pencere.style.transform = `translate(${mevcutX}px, ${mevcutY}px)`;
    });

    window.addEventListener('mouseup', () => {
      surukleniyor = false;
    });
  });
}

// Sayfa Yüklendiğinde Başlat
window.onload = function() {
  daktiloYaz(mesajlar[aktifDil].karsilama, 'hologram-metin');
  suruklemeyiBaslat();
};
