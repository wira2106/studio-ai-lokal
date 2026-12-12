// Pembungkus PWA Studio AI Lokal: memuat halaman web Studio (Google Apps Script) di layar penuh.
// Studio, data, dan login tetap di Apps Script; di sini hanya ikon, manifest, dan halaman offline.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var url = String(window.STUDIO_URL || '').trim();
  // URL halaman web Studio (deployment kedua). Bentuk Workspace: /a/macros/<domain>/s/<id>/exec.
  var POLA = /^https:\/\/script\.google\.com\/(a\/macros\/[^\/\s]+\/|macros\/)s\/[-\w]+\/(exec|dev)$/;
  var LOKAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//;   // hanya untuk uji lokal

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});

  function pesan(judul, teks, ulang) {
    $('studio').hidden = true;
    $('pesan').hidden = false;
    $('pesan-judul').textContent = judul;
    $('pesan-teks').textContent = teks;
    $('pesan-tombol').hidden = !ulang;
  }
  $('pesan-tombol').onclick = function () { location.reload(); };

  if (!POLA.test(url) && !LOKAL.test(url)) {
    $('tab').hidden = true;
    $('muat').hidden = true;
    pesan('Alamat Studio belum diisi', 'Isi STUDIO_URL di config.js dengan URL halaman web Studio (deployment kedua, diakhiri /exec), lalu publikasikan ulang.', false);
    return;
  }
  $('tab').href = url;
  if (!navigator.onLine) {
    pesan('Butuh koneksi internet', 'Studio berjalan di Google Apps Script dan Google Colab, jadi perlu internet.', true);
    window.addEventListener('online', function () { location.reload(); });
    return;
  }

  // Login Google di dalam bingkai butuh cookie pihak ketiga. Chrome dan Edge mengizinkannya;
  // Safari (semua browser di iPhone/iPad), Firefox, dan Brave memblokirnya, jadi di sana Studio dibuka langsung.
  var merek = ((navigator.userAgentData && navigator.userAgentData.brands) || []).map(function (b) { return b.brand; }).join(' ');
  if (!/Chrom|Edge/.test(merek) || /Brave/.test(merek)) {
    location.replace(url);
    return;
  }

  var bingkai = $('studio');
  bingkai.src = url;
  bingkai.hidden = false;
  $('muat').onclick = function () { bingkai.src = url; };
  try {
    if (!localStorage.getItem('studio.petunjuk')) $('petunjuk').hidden = false;
  } catch (e) {
    $('petunjuk').hidden = false;
  }
  $('mengerti').onclick = function () {
    $('petunjuk').hidden = true;
    try { localStorage.setItem('studio.petunjuk', '1'); } catch (e) { /* penyimpanan diblokir */ }
  };
})();
