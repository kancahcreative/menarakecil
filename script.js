(() => {
  'use strict';
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
    });
    mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Buka menu');
    }));
  }

  const episodes = {
    1: {
      title: 'SIAPA IBU<br><span>KANDUNGKU?</span>',
      plainTitle: 'Siapa Ibu Kandungku?',
      description: 'Sebuah surat membuat Alya mempertanyakan hal paling mendasar tentang dirinya: siapa ibu kandungnya? Pertanyaan itu menjadi awal dari rangkaian rahasia yang belum pernah ia bayangkan.',
      url: 'https://www.instagram.com/reel/DhpkNpWxqH8/',
      label: 'PART 01 / EPISODE SEBELUMNYA',
      poster: 'assets/surat-terakhir-ayah-part-01.webp'
    },
    2: {
      title: 'ALYA PUNYA<br><span>KEMBARAN?</span>',
      plainTitle: 'Alya Punya Kembaran?',
      description: 'Pertanyaan Alya belum selesai. Setelah surat terakhir ayahnya, muncul satu kemungkinan yang jauh lebih sulit dipercaya: bagaimana kalau selama ini ada seseorang yang memiliki wajah sepertinya?',
      url: 'https://www.instagram.com/reel/Dhp3xcAR0zD/',
      label: 'PART 02 / EPISODE SEBELUMNYA',
      poster: 'assets/surat-terakhir-ayah-part-02.webp'
    },
    3: {
      title: 'SIAPA TUKAR<br><span>OBAT AYAH?</span>',
      plainTitle: 'Siapa Tukar Obat Ayah?',
      description: 'Ayah ternyata meninggal bukan karena sakit. Saat rahasia malam kelahiran Alya terbongkar, satu pertanyaan muncul: siapa yang menukar obat Ayah?',
      url: 'https://www.instagram.com/reel/DhrqcWdRjCr/',
      youtube: 'https://www.youtube.com/shorts/w6hoS9K-nqU',
      label: 'PART 03 / EPISODE TERBARU',
      poster: 'assets/surat-terakhir-ayah-part-03.webp'
    }
  };

  const partButtons = document.querySelectorAll('.episode-seat[data-part]');
  const title = document.getElementById('episode-title');
  const description = document.getElementById('episode-description');
  const status = document.getElementById('selected-status');
  const watchLink = document.getElementById('watch-instagram');
  const poster = document.getElementById('series-poster');
  const posterPartLabel = document.getElementById('poster-part-label');

  function selectEpisode(part) {
    const episode = episodes[part];
    if (!episode) return;
    partButtons.forEach(button => {
      const active = Number(button.dataset.part) === Number(part);
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (title) title.innerHTML = episode.title;
    if (description) description.textContent = episode.description;
    if (status) status.textContent = episode.label;
    if (watchLink) watchLink.href = episode.url;
    const yt = document.getElementById('watch-youtube');
    if (yt) yt.href = episode.youtube || 'https://www.youtube.com/@menarakecilid';
    if (posterPartLabel) posterPartLabel.textContent = `PART ${String(part).padStart(2, '0')}`;
    if (poster) {
      if (episode.poster && poster.getAttribute('src') !== episode.poster) poster.src = episode.poster;
      poster.alt = `Poster Surat Terakhir Ayah, Part ${part}: ${episode.plainTitle}`;
    }
  }
  partButtons.forEach(button => button.addEventListener('click', () => selectEpisode(Number(button.dataset.part))));

  // Convert a wall-clock time in Asia/Jakarta to a UTC timestamp.
  function jakartaParts(date = new Date()) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
    }).formatToParts(date);
    return Object.fromEntries(parts.filter(p => p.type !== 'literal').map(p => [p.type, Number(p.value)]));
  }

  function nextDailyRelease(now = Date.now()) {
    const p = jakartaParts(new Date(now));
    let target = Date.UTC(p.year, p.month - 1, p.day, 18, 0, 0) - 7 * 60 * 60 * 1000;
    if (target <= now) target = Date.UTC(p.year, p.month - 1, p.day + 1, 18, 0, 0) - 7 * 60 * 60 * 1000;
    return target;
  }

  const hoursEl = document.getElementById('count-hours');
  const minutesEl = document.getElementById('count-minutes');
  const secondsEl = document.getElementById('count-seconds');
  const dateEl = document.getElementById('next-release-date');
  let releaseTarget = nextDailyRelease();
  const dateFormatter = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta', weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
  });
  function updateCountdown() {
    const now = Date.now();
    if (now >= releaseTarget) releaseTarget = nextDailyRelease(now);
    const remaining = Math.max(0, releaseTarget - now);
    const totalSeconds = Math.floor(remaining / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    if (dateEl) dateEl.textContent = dateFormatter.format(new Date(releaseTarget));
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  const year = document.getElementById('copyright-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
