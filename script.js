// Plus Website JS — countdown + smooth scroll (music uses native controls)

(() => {
  // ===== Year in footer =====
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // ===== Smooth scroll for anchor links in top nav =====
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  // ===== Countdown =====
  const targetISO = window.COUNTDOWN_TARGET || "2025-10-31T20:00:00-05:00";
  const targetDate = new Date(targetISO).getTime();
  const parts = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds'),
  };

  function update() {
    const now = Date.now();
    const diff = Math.max(0, targetDate - now);

    const s = Math.floor(diff / 1000);
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;

    if (parts.days) parts.days.textContent = String(d).padStart(2,'0');
    if (parts.hours) parts.hours.textContent = String(h).padStart(2,'0');
    if (parts.minutes) parts.minutes.textContent = String(m).padStart(2,'0');
    if (parts.seconds) parts.seconds.textContent = String(sec).padStart(2,'0');
  }

  update();
  setInterval(update, 1000);
})();
