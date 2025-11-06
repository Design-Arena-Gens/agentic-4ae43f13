(() => {
  const byId = (id) => document.getElementById(id);
  const today = new Date();
  byId('today').textContent = today.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' });
  byId('year').textContent = String(today.getFullYear());

  const btnTheme = byId('btn-theme');
  const btnPdf = byId('btn-pdf');
  const btnFs = byId('btn-fullscreen');
  const themeLight = document.getElementById('reveal-theme-light');
  const themeDark = document.getElementById('reveal-theme-dark');

  const savedTheme = localStorage.getItem('theme') || 'light';
  applyTheme(savedTheme);

  btnTheme.addEventListener('click', () => {
    const next = document.body.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });

  function applyTheme(mode){
    const dark = mode === 'dark';
    document.body.classList.toggle('dark', dark);
    themeDark.disabled = !dark;
    themeLight.disabled = dark;
  }

  btnPdf.addEventListener('click', () => {
    const baseUrl = window.location.href.split('?')[0];
    const url = baseUrl + '?print-pdf&showNotes=true';
    const w = window.open(url, '_blank', 'noopener');
    if (w) {
      // Try to auto-print after load
      const iv = setInterval(() => {
        try {
          if (w.document && w.document.readyState === 'complete') {
            clearInterval(iv);
            w.print();
          }
        } catch (_) {}
      }, 600);
    }
  });

  btnFs.addEventListener('click', async () => {
    if (!document.fullscreenElement) {
      try { await document.documentElement.requestFullscreen(); } catch(_) {}
    } else {
      try { await document.exitFullscreen(); } catch(_) {}
    }
  });
})();
