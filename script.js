
const karsilamaMesaji = "Merhaba! Ben FideBot 🤖 Fidelya Bektaş'ın interaktif portfolyosuna hoş geldin! Nereyi incelemek istersin? Aşağıdaki butonlardan veya üst menüden bir bölüm seç, senin için açayım!";
let harfIndex = 0;
let daktiloTimer;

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
  }, 25);
}

// Seçilen pencereyi tek başına açar, diğerlerini gizler
function sekmeAc(bolumId) {
  const tumPencereler = document.querySelectorAll('.pencere');
  tumPencereler.forEach(pencere => {
    pencere.style.display = 'none';
  });

  const secilen = document.getElementById(bolumId);
  if (secilen) {
    secilen.style.display = 'block';
  }

  // Eğer Rehber'e geri dönüldüyse karşılama mesajını tekrar yaz
  if (bolumId === 'hologram-alan') {
    daktiloYaz(karsilamaMesaji, 'hologram-metin');
  }
}

function mesajGoster(secim) {
  const ekran = document.getElementById('ekran-yazisi');

  if (secim === 'deneyim') {
    ekran.innerText = "> 2021-2024 yılları arasında .NET ve Spring Boot ekosistemlerinde ölçeklenebilir RESTful API, Clean Architecture, SOLID ve Redis önbellekleme çözümleri geliştirdim.";
  } 
  else if (secim === 'teknoloji') {
    ekran.innerText = "> Diller: C#, Python, Java, SQL, JS (ES6+) | Araçlar: Docker, RabbitMQ, PostgreSQL, MSSQL, Redis, MinIO, Git.";
  } 
  else if (secim === 'veri') {
    ekran.innerText = "> Marmara Üniversitesi & YÖK Veri Analizi Okulu (Yapay Zekâ ve Makine Öğrenmesi) programında veri işleme ve analitik sistemler üzerine uzmanlaşıyorum.";
  }
  else if (secim === 'iletisim') {
    ekran.innerText = "> Konum: Kocaeli, Türkiye | E-posta: bktsfidelya41@gmail.com | GitHub: https://github.com";
  }
}

window.onload = function() {
  daktiloYaz(karsilamaMesaji, 'hologram-metin');
};
