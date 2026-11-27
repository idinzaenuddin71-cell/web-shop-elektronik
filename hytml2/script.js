// Ambil elemen-elemen HTML
var searchInput = document.getElementById('searchInput');
var cards = document.getElementsByClassName('deal-card');
var catCards = document.getElementsByClassName('cat-card');
var navLinks = document.getElementById('subNav').getElementsByTagName('a');
var emptyMsg = document.getElementById('emptyMsg');
var btnReset = document.getElementById('btnReset');
var judulSection = document.getElementById('judulSection');

var kategoriAktif = 'semua';

// ==========================================
// 1. FUNGSI RATING & SKOR OTOMATIS
// ==========================================
function renderRatingOtomatis(card) {
  var rating = parseFloat(card.getAttribute('data-rating')) || 4.5;
  var votes = parseInt(card.getAttribute('data-votes')) || 50;
  var ratingContainer = card.querySelector('.auto-rating');
  var scorePill = card.querySelector('.score-pill');

  // Hitung skor otomatis (Skala 0 - 100)
  var bonusUlasan = votes / 30;
  if (bonusUlasan > 7) {
    bonusUlasan = 7;
  }
  var skorOtomatis = Math.round((rating / 5) * 92 + bonusUlasan);
  if (skorOtomatis > 99) {
    skorOtomatis = 99;
  }
  scorePill.innerText = 'Skor ' + skorOtomatis + '/100';

  // Bersihkan isi bintang sebelumnya
  ratingContainer.innerHTML = '';
  var bintangBulat = Math.round(rating);

  // Buat 5 bintang dengan perulangan for biasa
  for (var i = 1; i <= 5; i++) {
    var star = document.createElement('span');
    if (i <= bintangBulat) {
      star.className = 'star-btn filled';
    } else {
      star.className = 'star-btn';
    }
    star.innerText = '★';
    star.title = 'Beri nilai ' + i + ' bintang';

    // Simpan nilai bintang saat diklik
    pasangKlikBintang(star, card, i, rating, votes);
    ratingContainer.appendChild(star);
  }

  // Tampilkan angka rata-rata dan jumlah ulasan
  var label = document.createElement('span');
  label.className = 'rating-label';
  label.innerText = rating.toFixed(1) + ' (' + votes + ')';
  ratingContainer.appendChild(label);
}

function pasangKlikBintang(star, card, nilaiBaru, ratingLama, votesLama) {
  star.onclick = function(event) {
    event.stopPropagation(); // Supaya tidak membuka link saat klik bintang
    var totalSkorLama = ratingLama * votesLama;
    var votesBaru = votesLama + 1;
    var ratingBaru = ((totalSkorLama + nilaiBaru) / votesBaru).toFixed(1);

    card.setAttribute('data-rating', ratingBaru);
    card.setAttribute('data-votes', votesBaru);
    renderRatingOtomatis(card);
  };
}

// ==========================================
// 2. PENCARIAN & FILTER KATEGORI
// ==========================================
function filterProduk() {
  var kataKunci = searchInput.value.toLowerCase();
  var jumlahTampil = 0;

  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];
    var judul = card.querySelector('.deal-title').innerText.toLowerCase();
    var kategoriProduk = card.getAttribute('data-cat');

    var cocokKata = judul.indexOf(kataKunci) !== -1;
    var cocokKategori = (kategoriAktif === 'semua' || kategoriProduk === kategoriAktif);

    if (cocokKata && cocokKategori) {
      card.style.display = 'flex';
      jumlahTampil++;
    } else {
      card.style.display = 'none';
    }
  }

  // Tampilkan pesan jika produk kosong
  if (jumlahTampil === 0) {
    emptyMsg.style.display = 'block';
  } else {
    emptyMsg.style.display = 'none';
  }

  // Tampilkan tombol reset jika sedang memfilter
  if (kategoriAktif !== 'semua' || kataKunci !== '') {
    btnReset.style.display = 'inline-block';
  } else {
    btnReset.style.display = 'none';
  }
}

// Jalankan pencarian saat mengetik
searchInput.onkeyup = function() {
  filterProduk();
};

// ==========================================
// 3. EVENT KLIK MENU, KATEGORI & PRODUK
// ==========================================
// Pasang rating & link buka toko di setiap kartu produk
for (var i = 0; i < cards.length; i++) {
  renderRatingOtomatis(cards[i]);

  cards[i].onclick = function() {
    var linkTujuan = this.getAttribute('data-link');
    if (linkTujuan) {
      window.open(linkTujuan, '_blank');
    }
  };
}

// Klik pada menu navigasi atas
for (var j = 0; j < navLinks.length; j++) {
  navLinks[j].onclick = function(event) {
    event.preventDefault();

    for (var k = 0; k < navLinks.length; k++) {
      navLinks[k].classList.remove('active');
    }
    this.classList.add('active');

    kategoriAktif = this.getAttribute('data-cat');
    if (kategoriAktif === 'semua') {
      judulSection.innerText = 'Penawaran Elektronik Terverifikasi';
    } else {
      judulSection.innerText = 'Kategori: ' + this.innerText;
    }

    filterProduk();
  };
}

// Klik pada kotak kategori
for (var m = 0; m < catCards.length; m++) {
  catCards[m].onclick = function() {
    kategoriAktif = this.getAttribute('data-cat');
    var namaKat = this.querySelector('h4').innerText;
    judulSection.innerText = 'Kategori: ' + namaKat;

    document.getElementById('dealsGrid').scrollIntoView({ behavior: 'smooth' });
    filterProduk();
  };
}

// Fungsi tombol Reset / Tampilkan Semua
function resetFilter() {
  searchInput.value = '';
  kategoriAktif = 'semua';
  judulSection.innerText = 'Penawaran Elektronik Terverifikasi';

  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].classList.remove('active');
  }
  navLinks[0].classList.add('active');

  filterProduk();
}
