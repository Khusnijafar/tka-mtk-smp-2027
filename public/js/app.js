import {
  INFO_TKA,
  LEVEL_KOGNITIF,
  MATRIKS_ASESMEN,
  ROADMAP_PENGEMBANGAN,
} from './data/kerangka.js';
import { DAFTAR_MATERI } from './data/materi.js';
import { PAKET_SOAL_TAHAP_1, DAFTAR_SOAL, SOAL_TO_MATERI } from './data/soal.js';
import { icon } from './icons.js';

const STORAGE_KEY = 'siaptka_mtk_smp_2027_v1';
const THEME_KEY = 'siaptka_theme_v1';
const FONT_KEY = 'siaptka_reader_font_v1';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedTopics: [], bestScore: null, practicedIds: [] };
    const parsed = JSON.parse(raw);
    return {
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : null,
      practicedIds: Array.isArray(parsed.practicedIds) ? parsed.practicedIds : [],
    };
  } catch {
    return { completedTopics: [], bestScore: null, practicedIds: [] };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch {
    // Abaikan jika penyimpanan browser terbatas
  }
}

function loadFontSize() {
  try {
    const f = localStorage.getItem(FONT_KEY);
    return ['sm', 'md', 'lg'].includes(f) ? f : 'md';
  } catch {
    return 'md';
  }
}

const state = {
  view: 'beranda', // 'beranda' | 'kerangka' | 'materi' | 'latihan'
  theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
  readerFont: loadFontSize(),
  progress: loadProgress(),

  // Kisi-kisi
  kerangkaQuery: '',

  // Ruang Materi
  materiFilter: 'semua',
  materiQuery: '',
  activeTopicId: DAFTAR_MATERI[0].id,
  showContohLangkah: false,

  // Latihan & CBT
  quizMode: 'latihan', // 'latihan' | 'cbt'
  latihanFilter: 'semua',
  currentIndex: 0,
  answers: {},
  checkedMap: {},
  flaggedMap: {},
  cbtStarted: false,
  cbtFinished: false,
  cbtSecondsLeft: PAKET_SOAL_TAHAP_1.durasiMenit * 60,
  cbtTimerId: null,

  // Modal dialog
  modal: null, // { title, body, confirmLabel, cancelLabel, tone, onConfirmAction }
};

// ==================== UTILITAS ====================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatInlineMarkdown(escapedText) {
  return escapedText
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br />');
}

function renderRichMath(text) {
  if (!text) return '';
  const pattern = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  const parts = String(text).split(pattern);

  return parts
    .map((part) => {
      if (part.startsWith('$$') && part.endsWith('$$')) {
        const expr = part.slice(2, -2).trim();
        if (window.katex) {
          return window.katex.renderToString(expr, {
            displayMode: true,
            throwOnError: false,
          });
        }
        return `<div class="math-fallback">${escapeHtml(expr)}</div>`;
      }
      if (part.startsWith('$') && part.endsWith('$')) {
        const expr = part.slice(1, -1).trim();
        if (window.katex) {
          return window.katex.renderToString(expr, {
            displayMode: false,
            throwOnError: false,
          });
        }
        return `<code>${escapeHtml(expr)}</code>`;
      }
      return formatInlineMarkdown(escapeHtml(part));
    })
    .join('');
}

function showToast(message) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.innerHTML = `${icon('spark', 15)} <span>${escapeHtml(message)}</span>`;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(6px)';
    el.style.transition = 'all 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2400);
}

function isQuestionAnswered(soal, ans) {
  if (!ans) return false;
  if (soal.bentuk === 'pg') return typeof ans === 'string' && ans.length > 0;
  if (soal.bentuk === 'mcma') return Array.isArray(ans) && ans.length > 0;
  if (soal.bentuk === 'kategori') {
    return soal.pernyataan.every((p) => ans[p.id] === 'Benar' || ans[p.id] === 'Salah');
  }
  return false;
}

function isAnswerCorrect(soal, ans) {
  if (!isQuestionAnswered(soal, ans)) return false;
  if (soal.bentuk === 'pg') return ans === soal.kunci;
  if (soal.bentuk === 'mcma') {
    const sortedAns = [...ans].sort();
    const sortedKey = [...soal.kunci].sort();
    return (
      sortedAns.length === sortedKey.length &&
      sortedAns.every((v, idx) => v === sortedKey[idx])
    );
  }
  if (soal.bentuk === 'kategori') {
    return soal.pernyataan.every((p) => ans[p.id] === soal.kunci[p.id]);
  }
  return false;
}

function formatKunciLabel(soal) {
  if (soal.bentuk === 'pg') return `Pilihan ${soal.kunci}`;
  if (soal.bentuk === 'mcma') {
    const nomorBenar = soal.opsi
      .map((o, i) => (soal.kunci.includes(o.id) ? `Pernyataan (${i + 1})` : null))
      .filter(Boolean);
    return nomorBenar.join(', ');
  }
  if (soal.bentuk === 'kategori') {
    return soal.pernyataan.map((p, i) => `(${i + 1}) ${soal.kunci[p.id]}`).join(' • ');
  }
  return '';
}

function getFilteredQuestions() {
  if (state.quizMode === 'cbt' || state.latihanFilter === 'semua') {
    return DAFTAR_SOAL;
  }
  return DAFTAR_SOAL.filter((s) => s.elemenId === state.latihanFilter);
}

function getElementMastery(elemenId) {
  const materiEl = DAFTAR_MATERI.filter((m) => m.elemenId === elemenId);
  const materiDone = materiEl.filter((m) => state.progress.completedTopics.includes(m.id)).length;
  const soalEl = DAFTAR_SOAL.filter((s) => s.elemenId === elemenId);
  const soalDone = soalEl.filter((s) => state.progress.practicedIds.includes(s.id)).length;
  const totalUnit = materiEl.length + soalEl.length;
  const pct = totalUnit > 0 ? Math.round(((materiDone + soalDone) / totalUnit) * 100) : 0;
  return { materiDone, materiTotal: materiEl.length, soalDone, soalTotal: soalEl.length, pct };
}

function formatClock(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function stopCbtTimer() {
  if (state.cbtTimerId) {
    clearInterval(state.cbtTimerId);
    state.cbtTimerId = null;
  }
}

function startCbtSession() {
  stopCbtTimer();
  state.quizMode = 'cbt';
  state.cbtStarted = true;
  state.cbtFinished = false;
  state.currentIndex = 0;
  state.answers = {};
  state.flaggedMap = {};
  state.modal = null;
  state.cbtSecondsLeft = PAKET_SOAL_TAHAP_1.durasiMenit * 60;

  state.cbtTimerId = setInterval(() => {
    state.cbtSecondsLeft -= 1;
    const timerEl = document.getElementById('cbt-timer-display');
    const timerPill = document.getElementById('cbt-timer-pill');
    if (timerEl) timerEl.textContent = formatClock(Math.max(0, state.cbtSecondsLeft));
    if (timerPill && state.cbtSecondsLeft <= 300) timerPill.classList.add('warning');

    if (state.cbtSecondsLeft <= 0) {
      finishCbtSession();
    }
  }, 1000);

  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function finishCbtSession() {
  stopCbtTimer();
  state.cbtFinished = true;
  state.modal = null;

  let benar = 0;
  DAFTAR_SOAL.forEach((soal) => {
    if (isAnswerCorrect(soal, state.answers[soal.id])) {
      benar += 1;
      if (!state.progress.practicedIds.includes(soal.id)) {
        state.progress.practicedIds.push(soal.id);
      }
    }
  });

  const nilai = Math.round((benar / DAFTAR_SOAL.length) * 100);
  if (state.progress.bestScore === null || nilai > state.progress.bestScore) {
    state.progress.bestScore = nilai;
  }
  saveProgress();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openSubmitCbtModal() {
  const answered = DAFTAR_SOAL.filter((q) => isQuestionAnswered(q, state.answers[q.id])).length;
  const unanswered = DAFTAR_SOAL.length - answered;
  const flagged = DAFTAR_SOAL.filter((q) => state.flaggedMap[q.id]).length;

  let detail = `Anda telah menjawab ${answered} dari ${DAFTAR_SOAL.length} soal.`;
  if (unanswered > 0 || flagged > 0) {
    const notes = [];
    if (unanswered > 0) notes.push(`${unanswered} soal belum dijawab`);
    if (flagged > 0) notes.push(`${flagged} soal masih ditandai ragu-ragu`);
    detail += ` Perhatian: masih terdapat ${notes.join(' dan ')}.`;
  } else {
    detail += ' Seluruh soal telah terisi tanpa tanda ragu-ragu.';
  }

  state.modal = {
    title: 'Kumpulkan Simulasi Ujian CBT?',
    body: `${detail} Setelah dikumpulkan, skor dan pembahasan lengkap akan langsung ditampilkan.`,
    confirmLabel: 'Ya, Kumpulkan Ujian',
    cancelLabel: 'Periksa Kembali',
    confirmAction: 'confirm-finish-cbt',
  };
  renderModal();
}

function openExitCbtModal() {
  state.modal = {
    title: 'Keluar dari Sesi Ujian CBT?',
    body: 'Timer akan dihentikan dan jawaban pada sesi simulasi yang sedang berjalan tidak akan dinilai. Anda dapat mengulanginya kapan saja.',
    confirmLabel: 'Keluar ke Mode Latihan',
    cancelLabel: 'Lanjutkan Ujian',
    confirmAction: 'confirm-exit-cbt',
  };
  renderModal();
}

function openResetLatihanModal() {
  state.modal = {
    title: 'Reset Jawaban Latihan Saat Ini?',
    body: 'Pilihan jawaban dan tanda ragu-ragu pada sesi latihan akan dibersihkan agar Anda bisa berlatih dari awal. Progres kumulatif di Beranda tetap aman.',
    confirmLabel: 'Ya, Reset Jawaban',
    cancelLabel: 'Batal',
    confirmAction: 'confirm-reset-latihan',
  };
  renderModal();
}

// ==================== RENDER TIAP HALAMAN ====================

function renderBeranda() {
  const totalMateri = DAFTAR_MATERI.length;
  const selesaiMateri = state.progress.completedTopics.length;
  const persenMateri = Math.round((selesaiMateri / totalMateri) * 100);
  const soalDikuasai = state.progress.practicedIds.length;
  const persenSoal = Math.round((soalDikuasai / DAFTAR_SOAL.length) * 100);
  const skorTerbaik = state.progress.bestScore !== null ? `${state.progress.bestScore}` : '—';

  return `
    <div class="container view-fade">
      <section class="hero-card">
        <div class="hero-grid-bg" aria-hidden="true"></div>
        <svg class="hero-ornament" viewBox="0 0 360 360" fill="none" aria-hidden="true">
          <circle cx="210" cy="150" r="118" stroke="currentColor" stroke-width="1" stroke-dasharray="4 6"/>
          <circle cx="210" cy="150" r="76" stroke="currentColor" stroke-width="1"/>
          <path d="M92 268 L210 32 L328 268 Z" stroke="currentColor" stroke-width="1"/>
          <line x1="210" y1="20" x2="210" y2="300" stroke="currentColor" stroke-width="0.8"/>
          <line x1="70" y1="150" x2="340" y2="150" stroke="currentColor" stroke-width="0.8"/>
        </svg>

        <div class="hero-content">
          <div class="hero-pill">
            ${icon('spark', 14)}
            <span>Persiapan TKA SMP / MTs 2027 • Rilis Tahap 1</span>
          </div>
          <h1>Kuasai <em>Konsep &amp; Penalaran</em> Matematika Menuju TKA 2027</h1>
          <p>
            Ruang belajar terstruktur berdasarkan kerangka resmi <strong>Pusmendik Kemendikdasmen (${escapeHtml(INFO_TKA.dasarHukum)})</strong>.
            Pelajari inti materi secara tenang, pahami strategi soal penalaran, lalu uji ketepatanmu melalui simulasi CBT berformat asli.
          </p>
          <div class="hero-actions">
            <button type="button" class="btn btn-gold" data-action="go-view" data-view="materi">
              ${icon('book', 17)}
              <span>Mulai Belajar Materi</span>
            </button>
            <button type="button" class="btn btn-ghost-light" data-action="go-view" data-view="latihan">
              ${icon('exam', 17)}
              <span>Latihan &amp; Simulasi CBT</span>
            </button>
            <button type="button" class="btn btn-ghost-light" data-action="go-view" data-view="kerangka">
              ${icon('compass', 17)}
              <span>Kisi-Kisi Resmi</span>
            </button>
          </div>
        </div>
      </section>

      <section class="stats-grid" aria-label="Ringkasan Progres Belajar">
        <div class="stat-card">
          <div class="stat-top">
            <span>Progres Materi</span>
            ${icon('book', 16)}
          </div>
          <div class="stat-value">${selesaiMateri}<span style="font-size:1.1rem;color:var(--ink-muted);font-weight:400;"> / ${totalMateri}</span></div>
          <div class="stat-note">${persenMateri}% topik Tahap 1 telah selesai dipelajari</div>
          <div class="progress-track"><div class="progress-fill" style="width:${persenMateri}%"></div></div>
        </div>

        <div class="stat-card">
          <div class="stat-top">
            <span>Penguasaan Soal</span>
            ${icon('check', 16)}
          </div>
          <div class="stat-value">${soalDikuasai}<span style="font-size:1.1rem;color:var(--ink-muted);font-weight:400;"> / ${DAFTAR_SOAL.length}</span></div>
          <div class="stat-note">${persenSoal}% soal latihan dijawab benar</div>
          <div class="progress-track"><div class="progress-fill emerald" style="width:${persenSoal}%"></div></div>
        </div>

        <div class="stat-card">
          <div class="stat-top">
            <span>Skor CBT Terbaik</span>
            ${icon('award', 16)}
          </div>
          <div class="stat-value">${skorTerbaik}</div>
          <div class="stat-note">${state.progress.bestScore !== null ? 'Capaian tertinggi pada Mode Simulasi Ujian' : 'Mulai Simulasi CBT untuk mencatat skor'}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${state.progress.bestScore ?? 0}%"></div></div>
        </div>

        <div class="stat-card">
          <div class="stat-top">
            <span>Struktur Asesmen</span>
            ${icon('layers', 16)}
          </div>
          <div class="stat-value">4 <span style="font-size:1.05rem;color:var(--ink-muted);font-weight:400;">Elemen</span></div>
          <div class="stat-note">10 Sub-elemen • 3 Level Kognitif • 12 Proses Berpikir</div>
          <div class="progress-track"><div class="progress-fill" style="width:100%;opacity:0.35"></div></div>
        </div>
      </section>

      <div class="section-head">
        <div>
          <span class="eyebrow">Kurikulum Asesmen</span>
          <h2>Empat Elemen Utama Matematika SMP</h2>
          <p class="section-sub">Pilih elemen untuk langsung mendalami bahan ajar atau menguji pemahaman soalnya.</p>
        </div>
      </div>

      <div class="cards-grid-2">
        ${MATRIKS_ASESMEN.map((el) => {
          const m = getElementMastery(el.id);
          const badgeClass =
            el.statusTahap === 'lengkap'
              ? 'badge-emerald'
              : el.statusTahap === 'sebagian'
                ? 'badge-navy'
                : 'badge-gold';
          return `
            <div class="card card-interactive">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;margin-bottom:1rem;">
                <div style="display:flex;align-items:center;gap:0.75rem;">
                  <div class="icon-frame">${icon(el.ikon, 21)}</div>
                  <div>
                    <span class="elemen-index">ELEMEN 0${el.nomor}</span>
                    <h3 style="margin:0;">${escapeHtml(el.elemen)}</h3>
                  </div>
                </div>
                <span class="badge ${badgeClass}">${escapeHtml(el.tahapRilis)}</span>
              </div>

              <p style="margin-bottom:0.9rem;">
                Mencakup <strong>${el.subElemen.length} sub-elemen</strong>:
                ${el.subElemen.map((s) => escapeHtml(s.nama)).join(', ')}.
              </p>

              <div style="margin-bottom:1.05rem;">
                <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--ink-muted);margin-bottom:0.3rem;">
                  <span>Progres Elemen (${m.materiDone}/${m.materiTotal} materi • ${m.soalDone}/${m.soalTotal} soal)</span>
                  <strong style="color:var(--ink);">${m.pct}%</strong>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${m.pct}%"></div></div>
              </div>

              <div style="display:flex;flex-wrap:wrap;gap:0.55rem;">
                <button type="button" class="btn btn-primary btn-sm" data-action="jump-materi-elemen" data-elemen="${el.id}">
                  ${icon('book', 15)} <span>Pelajari Materi</span>
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-action="jump-soal-elemen" data-elemen="${el.id}">
                  ${icon('exam', 15)} <span>Latihan Soal</span>
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="section-head">
        <div>
          <span class="eyebrow">Format Instrumen</span>
          <h2>Tiga Bentuk Soal Resmi TKA Pusmendik</h2>
          <p class="section-sub">Seluruh format soal di bawah ini telah terintegrasi penuh dalam ruang latihan &amp; CBT.</p>
        </div>
      </div>

      <div class="cards-grid-3">
        ${INFO_TKA.bentukSoal
          .map(
            (b) => `
          <div class="card">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
              <div class="icon-frame">${icon(b.ikon, 20)}</div>
              <span class="badge badge-gold">${escapeHtml(b.kode)}</span>
            </div>
            <h3>${escapeHtml(b.nama)}</h3>
            <p>${escapeHtml(b.deskripsi)}</p>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="section-head">
        <div>
          <span class="eyebrow">Pengembangan Bertahap</span>
          <h2>Peta Jalan Menuju TKA 2027</h2>
          <p class="section-sub">Konten dibangun secara sistematis per tahap agar setiap elemen dikupas tuntas.</p>
        </div>
      </div>

      <div class="roadmap-list">
        ${ROADMAP_PENGEMBANGAN.map((rm) => {
          const badge =
            rm.status === 'aktif'
              ? '<span class="badge badge-emerald">Aktif Saat Ini</span>'
              : rm.status === 'berikutnya'
                ? '<span class="badge badge-gold">Tahap Berikutnya</span>'
                : '<span class="badge badge-muted">Terjadwal</span>';
          return `
            <div class="roadmap-card ${rm.status === 'aktif' ? 'aktif' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.55rem;">
                <span class="elemen-index">${escapeHtml(rm.tahap.toUpperCase())}</span>
                ${badge}
              </div>
              <div style="font-family:var(--font-serif);font-weight:600;font-size:1.08rem;line-height:1.3;">${escapeHtml(rm.judul)}</div>
              <ul>
                ${rm.rincian.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderKerangka() {
  const q = state.kerangkaQuery.trim().toLowerCase();

  const filteredMatriks = MATRIKS_ASESMEN.map((el) => {
    if (!q) return el;
    const matchElemen = el.elemen.toLowerCase().includes(q);
    const matchingSubs = el.subElemen.filter(
      (sub) =>
        matchElemen ||
        sub.nama.toLowerCase().includes(q) ||
        sub.kode.toLowerCase().includes(q) ||
        sub.kompetensi.some((k) => k.toLowerCase().includes(q)) ||
        (sub.batasan && sub.batasan.toLowerCase().includes(q))
    );
    return { ...el, subElemen: matchingSubs };
  }).filter((el) => el.subElemen.length > 0);

  return `
    <div class="container view-fade">
      <div class="card" style="margin-bottom:1.75rem;padding:clamp(1.5rem,3vw,2.2rem);">
        <span class="eyebrow">Dokumen Acuan • ${escapeHtml(INFO_TKA.dasarHukum)}</span>
        <h1 class="display-title" style="font-size:clamp(1.65rem,3vw,2.3rem);margin:0.4rem 0 0.7rem;">
          Kisi-Kisi &amp; Matriks Asesmen TKA Matematika SMP 2027
        </h1>
        <p style="max-width:780px;">${escapeHtml(INFO_TKA.ringkasanTujuan)}</p>
        <div style="margin-top:1.1rem;display:flex;flex-wrap:wrap;gap:0.45rem;">
          ${INFO_TKA.limaKemampuan
            .map((k) => `<span class="badge badge-muted">${icon('check', 13)} ${escapeHtml(k)}</span>`)
            .join('')}
        </div>
      </div>

      <div class="section-head" style="margin-top:1.5rem;">
        <div>
          <span class="eyebrow">Taksonomi Kognitif</span>
          <h2>3 Level Kognitif &amp; 12 Proses Berpikir</h2>
          <p class="section-sub">Setiap sub-elemen dapat diujikan pada satu maupun beberapa level kognitif berikut.</p>
        </div>
      </div>

      <div class="cards-grid-3" style="margin-bottom:2rem;">
        ${LEVEL_KOGNITIF.map((lvl) => {
          const badgeCls =
            lvl.warna === 'emerald'
              ? 'badge-emerald'
              : lvl.warna === 'blue'
                ? 'badge-navy'
                : 'badge-gold';
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.65rem;">
                <span class="badge ${badgeCls}">Level ${lvl.level} • ${lvl.kode}</span>
                <span style="font-size:0.75rem;color:var(--ink-muted);font-style:italic;">${escapeHtml(lvl.istilahAsing)}</span>
              </div>
              <h3>${escapeHtml(lvl.nama)}</h3>
              <p style="font-size:0.86rem;">${escapeHtml(lvl.ringkasan)}</p>
              <div class="proses-list">
                ${lvl.prosesBerpikir
                  .map(
                    (p) => `
                  <div class="proses-row">
                    <strong style="color:var(--ink);">${escapeHtml(p.nama)}</strong> — ${escapeHtml(p.deskripsi)}
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="section-head">
        <div>
          <span class="eyebrow">Matriks Resmi</span>
          <h2>4 Elemen &amp; 10 Sub-elemen Kompetensi</h2>
          <p class="section-sub">Irisan materi Kurikulum 2013 &amp; Kurikulum Merdeka jenjang SMP/MTs/Sederajat.</p>
        </div>
        <div class="search-bar">
          <span class="search-icon">${icon('search', 16)}</span>
          <input
            type="search"
            id="kerangka-search"
            class="search-input"
            placeholder="Cari kompetensi (misal: Pythagoras, SPLDV, peluang)..."
            value="${escapeHtml(state.kerangkaQuery)}"
            data-action="search-kerangka"
          />
        </div>
      </div>

      ${
        filteredMatriks.length === 0
          ? `<div class="card" style="text-align:center;padding:2.5rem;">
              <p>Tidak ditemukan kompetensi yang cocok dengan kata kunci <strong>"${escapeHtml(state.kerangkaQuery)}"</strong>.</p>
              <button type="button" class="btn btn-secondary btn-sm" style="margin-top:0.85rem;" data-action="clear-kerangka-search">Tampilkan Semua Kisi-Kisi</button>
            </div>`
          : filteredMatriks
              .map((el) => {
                const m = getElementMastery(el.id);
                return `
                <div class="elemen-block">
                  <div class="elemen-header">
                    <div style="display:flex;align-items:center;gap:0.85rem;">
                      <div class="icon-frame">${icon(el.ikon, 20)}</div>
                      <div>
                        <span class="elemen-index">ELEMEN 0${el.nomor} • PENGUASAAN ${m.pct}%</span>
                        <h3 class="elemen-title">${escapeHtml(el.elemen)}</h3>
                      </div>
                    </div>
                    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                      <button type="button" class="btn btn-secondary btn-sm" data-action="jump-materi-elemen" data-elemen="${el.id}">
                        ${icon('book', 15)} <span>Buka Materi (${m.materiDone}/${m.materiTotal})</span>
                      </button>
                      <button type="button" class="btn btn-primary btn-sm" data-action="jump-soal-elemen" data-elemen="${el.id}">
                        ${icon('exam', 15)} <span>Latihan Soal (${m.soalDone}/${m.soalTotal})</span>
                      </button>
                    </div>
                  </div>

                  <div class="subelemen-grid">
                    ${el.subElemen
                      .map(
                        (sub) => `
                      <div class="subelemen-item">
                        <h4>
                          <span class="badge badge-gold">${escapeHtml(sub.kode)}</span>
                          <span>${escapeHtml(sub.nama)}</span>
                        </h4>
                        <ul>
                          ${sub.kompetensi.map((k) => `<li>${escapeHtml(k)}</li>`).join('')}
                        </ul>
                        ${
                          sub.batasan
                            ? `<div class="batasan-note"><strong>Batasan / Catatan Resmi:</strong> ${escapeHtml(sub.batasan)}</div>`
                            : ''
                        }
                      </div>
                    `
                      )
                      .join('')}
                  </div>
                </div>
              `;
              })
              .join('')
      }
    </div>
  `;
}

function renderMateri() {
  const q = state.materiQuery.trim().toLowerCase();

  const filteredTopics = DAFTAR_MATERI.filter((m) => {
    const matchElemen = state.materiFilter === 'semua' || m.elemenId === state.materiFilter;
    if (!matchElemen) return false;
    if (!q) return true;
    return (
      m.judul.toLowerCase().includes(q) ||
      m.ringkasan.toLowerCase().includes(q) ||
      m.elemenNama.toLowerCase().includes(q) ||
      m.poinKunci.some((p) => p.toLowerCase().includes(q)) ||
      m.tipsPenalaran.toLowerCase().includes(q)
    );
  });

  const currentTopic =
    filteredTopics.find((m) => m.id === state.activeTopicId) || filteredTopics[0] || null;

  if (currentTopic && currentTopic.id !== state.activeTopicId) {
    state.activeTopicId = currentTopic.id;
  }

  const idxInFiltered = currentTopic
    ? filteredTopics.findIndex((m) => m.id === currentTopic.id)
    : -1;
  const prevTopic = idxInFiltered > 0 ? filteredTopics[idxInFiltered - 1] : null;
  const nextTopic =
    idxInFiltered >= 0 && idxInFiltered < filteredTopics.length - 1
      ? filteredTopics[idxInFiltered + 1]
      : null;

  const selesaiTotal = state.progress.completedTopics.length;
  const persenTotal = Math.round((selesaiTotal / DAFTAR_MATERI.length) * 100);

  const filterChips = [
    { id: 'semua', label: `Semua (${DAFTAR_MATERI.length})`, ic: 'layers' },
    { id: 'bilangan', label: 'Bilangan Real', ic: 'numbers' },
    { id: 'aljabar', label: 'Aljabar', ic: 'algebra' },
    { id: 'geometri', label: 'Geometri', ic: 'geometry' },
    { id: 'data-peluang', label: 'Data & Peluang', ic: 'stats' },
  ];

  return `
    <div class="container view-fade">
      <div class="section-head" style="margin-top:0;">
        <div>
          <span class="eyebrow">Pustaka Konsep • Tahap 1</span>
          <h1 class="display-title" style="font-size:clamp(1.6rem,3vw,2.2rem);margin-top:0.25rem;">Ruang Materi Matematika SMP</h1>
          <p class="section-sub">Rumus inti, catatan strategis soal penalaran, dan contoh soal terbimbing.</p>
        </div>
        <div class="search-bar">
          <span class="search-icon">${icon('search', 16)}</span>
          <input
            type="search"
            id="materi-search"
            class="search-input"
            placeholder="Cari rumus atau topik (misal: notasi ilmiah, FPB, diskon)..."
            value="${escapeHtml(state.materiQuery)}"
            data-action="search-materi"
          />
        </div>
      </div>

      <div class="toolbar-row">
        <div class="filter-bar" role="tablist" aria-label="Filter Elemen Materi">
          ${filterChips
            .map(
              (c) => `
            <button
              type="button"
              class="chip-btn ${state.materiFilter === c.id ? 'active' : ''}"
              data-action="filter-materi"
              data-filter="${c.id}"
            >
              ${icon(c.ic, 14)}
              <span>${escapeHtml(c.label)}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      ${
        !currentTopic
          ? `<div class="card" style="text-align:center;padding:2.5rem;">
              <p>Tidak ditemukan modul materi untuk kata kunci <strong>"${escapeHtml(state.materiQuery)}"</strong>.</p>
              <button type="button" class="btn btn-secondary btn-sm" style="margin-top:0.9rem;" data-action="clear-materi-search">Reset Pencarian</button>
            </div>`
          : (() => {
              const isCompleted = state.progress.completedTopics.includes(currentTopic.id);
              return `
                <div class="materi-layout">
                  <aside class="materi-sidebar" aria-label="Daftar Topik Materi">
                    <div class="sidebar-progress">
                      <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--ink-muted);margin-bottom:0.3rem;">
                        <span>Ketuntasan Pustaka</span>
                        <strong style="color:var(--ink);">${selesaiTotal}/${DAFTAR_MATERI.length} (${persenTotal}%)</strong>
                      </div>
                      <div class="progress-track"><div class="progress-fill emerald" style="width:${persenTotal}%"></div></div>
                    </div>

                    <div class="topic-list">
                      ${filteredTopics
                        .map((m) => {
                          const done = state.progress.completedTopics.includes(m.id);
                          return `
                            <button
                              type="button"
                              class="topic-item ${m.id === currentTopic.id ? 'active' : ''}"
                              data-action="select-topic"
                              data-topic="${m.id}"
                            >
                              <div>
                                <span class="topic-item-title">${escapeHtml(m.judul)}</span>
                                <span class="topic-item-meta">${escapeHtml(m.kodeSub)} • ${m.estimasiMenit} mnt • ${m.statusModul === 'lengkap' ? 'Lengkap' : 'Ringkasan'}</span>
                              </div>
                              ${done ? `<span class="done-badge" title="Selesai dipelajari">${icon('check', 13)}</span>` : ''}
                            </button>
                          `;
                        })
                        .join('')}
                    </div>
                  </aside>

                  <article class="materi-reader font-${state.readerFont}">
                    <div class="reader-top">
                      <div style="display:flex;gap:0.45rem;flex-wrap:wrap;align-items:center;">
                        <span class="badge badge-navy">${escapeHtml(currentTopic.elemenNama)} • ${escapeHtml(currentTopic.kodeSub)}</span>
                        <span class="badge ${currentTopic.statusModul === 'lengkap' ? 'badge-emerald' : 'badge-gold'}">
                          ${currentTopic.statusModul === 'lengkap' ? 'Modul Lengkap Tahap 1' : 'Ringkasan Rumus Esensial'}
                        </span>
                        <span class="badge badge-muted">${icon('clock', 12)} ~${currentTopic.estimasiMenit} mnt</span>
                      </div>

                      <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
                        <div class="font-switcher" role="group" aria-label="Ukuran huruf baca">
                          <button type="button" class="${state.readerFont === 'sm' ? 'active' : ''}" data-action="set-font" data-font="sm" title="Teks kecil">A-</button>
                          <button type="button" class="${state.readerFont === 'md' ? 'active' : ''}" data-action="set-font" data-font="md" title="Teks standar">A</button>
                          <button type="button" class="${state.readerFont === 'lg' ? 'active' : ''}" data-action="set-font" data-font="lg" title="Teks besar">A+</button>
                        </div>

                        <button
                          type="button"
                          class="btn btn-sm ${isCompleted ? 'btn-emerald' : 'btn-secondary'}"
                          data-action="toggle-topic-done"
                          data-topic="${currentTopic.id}"
                        >
                          ${icon('check', 15)}
                          <span>${isCompleted ? 'Selesai Dipelajari' : 'Tandai Selesai'}</span>
                        </button>
                      </div>
                    </div>

                    <h2>${escapeHtml(currentTopic.judul)}</h2>
                    <p class="reader-lead">${escapeHtml(currentTopic.ringkasan)}</p>

                    <div class="poin-box">
                      <h3>${icon('book', 18)} <span>Konsep &amp; Rumus Kunci</span></h3>
                      <ul>
                        ${currentTopic.poinKunci.map((p) => `<li>${renderRichMath(p)}</li>`).join('')}
                      </ul>
                    </div>

                    <div class="tips-callout">
                      <div class="tips-head">
                        ${icon('bulb', 16)}
                        <span>Strategi Penalaran &amp; Waspada Jebakan TKA</span>
                      </div>
                      <div>${renderRichMath(currentTopic.tipsPenalaran)}</div>
                    </div>

                    <div class="contoh-box">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.65rem;flex-wrap:wrap;">
                        <strong style="display:inline-flex;align-items:center;gap:0.45rem;font-family:var(--font-serif);font-size:1.12rem;">
                          ${icon('exam', 17)}
                          <span>Contoh Soal Terbimbing</span>
                        </strong>
                        <button type="button" class="btn btn-secondary btn-sm" data-action="toggle-contoh">
                          ${state.showContohLangkah ? 'Sembunyikan Langkah' : 'Buka Langkah Penyelesaian'}
                        </button>
                      </div>
                      <div style="margin-top:0.8rem;">
                        ${renderRichMath(currentTopic.contohTerbimbing.soal)}
                      </div>
                      ${
                        state.showContohLangkah
                          ? `
                        <div class="contoh-langkah">
                          <strong style="font-size:0.86rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--gold);">Langkah Penyelesaian</strong>
                          <ol style="margin:0.55rem 0 0;padding-left:1.25rem;">
                            ${currentTopic.contohTerbimbing.langkah
                              .map((l) => `<li style="margin-top:0.45rem;">${renderRichMath(l)}</li>`)
                              .join('')}
                          </ol>
                        </div>
                      `
                          : ''
                      }
                    </div>

                    <div class="reader-footer">
                      <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                        ${
                          prevTopic
                            ? `<button type="button" class="btn btn-secondary btn-sm" data-action="select-topic" data-topic="${prevTopic.id}">${icon('arrowLeft', 15)} <span>Sebelumnya</span></button>`
                            : ''
                        }
                        ${
                          nextTopic
                            ? `<button type="button" class="btn btn-primary btn-sm" data-action="select-topic" data-topic="${nextTopic.id}"><span>Topik Berikutnya</span> ${icon('arrowRight', 15)}</button>`
                            : ''
                        }
                      </div>
                      <button
                        type="button"
                        class="btn btn-secondary btn-sm"
                        data-action="jump-soal-elemen"
                        data-elemen="${currentTopic.elemenId}"
                      >
                        ${icon('exam', 15)}
                        <span>Uji Soal ${escapeHtml(currentTopic.elemenNama)}</span>
                      </button>
                    </div>
                  </article>
                </div>
              `;
            })()
      }
    </div>
  `;
}

function renderQuestionInput(soal, showGrading) {
  const currentAns = state.answers[soal.id];

  if (soal.bentuk === 'pg') {
    return `
      <div class="options-stack" role="radiogroup" aria-label="Pilihan Jawaban">
        ${soal.opsi
          .map((o) => {
            const checked = currentAns === o.id;
            let stateCls = checked ? 'selected' : '';
            let tag = '';
            if (showGrading) {
              if (o.id === soal.kunci) {
                stateCls = 'opt-correct';
                tag = `<span class="badge badge-emerald opt-status-tag">${icon('check', 12)} Kunci</span>`;
              } else if (checked && o.id !== soal.kunci) {
                stateCls = 'opt-wrong';
                tag = `<span class="badge badge-crimson opt-status-tag">${icon('x', 12)} Pilihanmu</span>`;
              }
            }
            return `
              <label class="option-label ${stateCls}">
                <input
                  type="radio"
                  name="q-${soal.id}"
                  value="${o.id}"
                  ${checked ? 'checked' : ''}
                  data-action="answer-pg"
                  data-soal="${soal.id}"
                />
                <span class="option-key">${o.id}.</span>
                <span>${renderRichMath(o.teks)}</span>
                ${tag}
              </label>
            `;
          })
          .join('')}
      </div>
    `;
  }

  if (soal.bentuk === 'mcma') {
    const selectedArr = Array.isArray(currentAns) ? currentAns : [];
    return `
      <div class="format-hint">
        ${icon('mcma', 16)}
        <span>Pilihan Ganda Kompleks (MCMA): Centang semua pernyataan yang benar.</span>
      </div>
      <div class="options-stack">
        ${soal.opsi
          .map((o, idx) => {
            const checked = selectedArr.includes(o.id);
            const isKey = soal.kunci.includes(o.id);
            let stateCls = checked ? 'selected' : '';
            let tag = '';
            if (showGrading) {
              if (checked && isKey) {
                stateCls = 'opt-correct';
                tag = `<span class="badge badge-emerald opt-status-tag">${icon('check', 12)} Tepat</span>`;
              } else if (checked && !isKey) {
                stateCls = 'opt-wrong';
                tag = `<span class="badge badge-crimson opt-status-tag">${icon('x', 12)} Kurang Tepat</span>`;
              } else if (!checked && isKey) {
                stateCls = 'opt-missed';
                tag = `<span class="badge badge-emerald opt-status-tag">Seharusnya Dipilih</span>`;
              }
            }
            return `
              <label class="option-label ${stateCls}">
                <input
                  type="checkbox"
                  value="${o.id}"
                  ${checked ? 'checked' : ''}
                  data-action="answer-mcma"
                  data-soal="${soal.id}"
                />
                <span class="option-key">(${idx + 1})</span>
                <span>${renderRichMath(o.teks)}</span>
                ${tag}
              </label>
            `;
          })
          .join('')}
      </div>
    `;
  }

  if (soal.bentuk === 'kategori') {
    const mapAns = currentAns && typeof currentAns === 'object' ? currentAns : {};
    return `
      <div class="format-hint">
        ${icon('kategori', 16)}
        <span>Pilihan Ganda Kompleks Kategori: Tentukan Benar atau Salah pada tiap baris pernyataan.</span>
      </div>
      <div class="kategori-wrap">
        <table class="kategori-table">
          <thead>
            <tr>
              <th>Pernyataan</th>
              <th class="center">Benar</th>
              <th class="center">Salah</th>
              ${showGrading ? '<th class="center">Kunci</th>' : ''}
            </tr>
          </thead>
          <tbody>
            ${soal.pernyataan
              .map((p, idx) => {
                const userVal = mapAns[p.id];
                const keyVal = soal.kunci[p.id];
                const rowCls = showGrading
                  ? userVal === keyVal
                    ? 'kat-correct'
                    : 'kat-wrong'
                  : '';
                return `
                  <tr class="${rowCls}">
                    <td><strong style="font-family:var(--font-mono);color:var(--gold);margin-right:0.35rem;">(${idx + 1})</strong> ${renderRichMath(p.teks)}</td>
                    <td class="center">
                      <input
                        type="radio"
                        name="kat-${soal.id}-${p.id}"
                        value="Benar"
                        aria-label="Pernyataan ${idx + 1} Benar"
                        ${userVal === 'Benar' ? 'checked' : ''}
                        data-action="answer-kategori"
                        data-soal="${soal.id}"
                        data-pernyataan="${p.id}"
                      />
                    </td>
                    <td class="center">
                      <input
                        type="radio"
                        name="kat-${soal.id}-${p.id}"
                        value="Salah"
                        aria-label="Pernyataan ${idx + 1} Salah"
                        ${userVal === 'Salah' ? 'checked' : ''}
                        data-action="answer-kategori"
                        data-soal="${soal.id}"
                        data-pernyataan="${p.id}"
                      />
                    </td>
                    ${
                      showGrading
                        ? `<td class="center"><span class="badge ${userVal === keyVal ? 'badge-emerald' : 'badge-crimson'}">${keyVal}</span></td>`
                        : ''
                    }
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  return '';
}

function renderCbtResult() {
  let totalBenar = 0;
  const statsElemen = {};
  const statsLevel = {
    L1: { nama: 'Level 1 — Pengetahuan & Pemahaman', benar: 0, total: 0 },
    L2: { nama: 'Level 2 — Aplikasi', benar: 0, total: 0 },
    L3: { nama: 'Level 3 — Penalaran', benar: 0, total: 0 },
  };

  DAFTAR_SOAL.forEach((soal) => {
    const ok = isAnswerCorrect(soal, state.answers[soal.id]);
    if (ok) totalBenar += 1;

    if (!statsElemen[soal.elemen]) {
      statsElemen[soal.elemen] = { benar: 0, total: 0 };
    }
    statsElemen[soal.elemen].total += 1;
    if (ok) statsElemen[soal.elemen].benar += 1;

    if (statsLevel[soal.level]) {
      statsLevel[soal.level].total += 1;
      if (ok) statsLevel[soal.level].benar += 1;
    }
  });

  const skor = Math.round((totalBenar / DAFTAR_SOAL.length) * 100);
  const waktuTerpakai = PAKET_SOAL_TAHAP_1.durasiMenit * 60 - Math.max(0, state.cbtSecondsLeft);
  const predikat =
    skor >= 85
      ? 'Sangat Siap — Penguasaan Unggul'
      : skor >= 70
        ? 'Baik — Pertahankan Konsistensi'
        : skor >= 50
          ? 'Cukup — Perkuat Topik Penalaran'
          : 'Tahap Awal — Ulas Kembali Konsep Inti';

  return `
    <div class="container view-fade">
      <div class="score-banner">
        <span class="hero-pill">${icon('award', 14)} <span>Laporan Evaluasi Simulasi CBT</span></span>
        <div class="score-big">${skor}</div>
        <div style="font-family:var(--font-serif);font-size:1.25rem;font-style:italic;color:var(--gold-bright);margin-bottom:0.45rem;">
          ${escapeHtml(predikat)}
        </div>
        <div style="font-size:0.96rem;color:var(--hero-muted);margin-bottom:1.5rem;">
          Jawaban tepat <strong>${totalBenar} dari ${DAFTAR_SOAL.length} butir</strong> • Durasi pengerjaan <strong>${formatClock(waktuTerpakai)}</strong>
        </div>
        <div style="display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-gold" data-action="start-cbt">
            ${icon('refresh', 16)} <span>Ulangi Simulasi CBT</span>
          </button>
          <button type="button" class="btn btn-ghost-light" data-action="switch-quiz-mode" data-mode="latihan">
            ${icon('book', 16)} <span>Kembali ke Mode Latihan</span>
          </button>
        </div>
      </div>

      <div class="cards-grid-2" style="margin-bottom:2rem;">
        <div class="card">
          <span class="eyebrow">Diagnostik Konten</span>
          <h3 style="margin-top:0.25rem;">Penguasaan per Elemen Materi</h3>
          <div class="proses-list">
            ${Object.entries(statsElemen)
              .map(([nama, st]) => {
                const pct = Math.round((st.benar / st.total) * 100);
                return `
                  <div class="proses-row">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">
                      <strong style="color:var(--ink);">${escapeHtml(nama)}</strong>
                      <span class="badge ${pct >= 75 ? 'badge-emerald' : pct >= 50 ? 'badge-navy' : 'badge-gold'}">
                        ${st.benar}/${st.total} (${pct}%)
                      </span>
                    </div>
                    <div class="progress-track"><div class="progress-fill ${pct >= 75 ? 'emerald' : ''}" style="width:${pct}%"></div></div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="card">
          <span class="eyebrow">Diagnostik Kognitif</span>
          <h3 style="margin-top:0.25rem;">Penguasaan per Level Berpikir</h3>
          <div class="proses-list">
            ${Object.values(statsLevel)
              .map((st) => {
                const pct = st.total > 0 ? Math.round((st.benar / st.total) * 100) : 0;
                return `
                  <div class="proses-row">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">
                      <strong style="color:var(--ink);">${escapeHtml(st.nama)}</strong>
                      <span class="badge ${pct >= 75 ? 'badge-emerald' : pct >= 50 ? 'badge-navy' : 'badge-gold'}">
                        ${st.benar}/${st.total} (${pct}%)
                      </span>
                    </div>
                    <div class="progress-track"><div class="progress-fill ${pct >= 75 ? 'emerald' : ''}" style="width:${pct}%"></div></div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>

      <div class="section-head">
        <div>
          <span class="eyebrow">Tinjauan Jawaban</span>
          <h2>Pembahasan Lengkap Nomor 1–${DAFTAR_SOAL.length}</h2>
          <p class="section-sub">Setiap soal dilengkapi tautan langsung menuju modul materi terkait apabila perlu diulas.</p>
        </div>
      </div>

      ${DAFTAR_SOAL.map((soal) => {
        const benar = isAnswerCorrect(soal, state.answers[soal.id]);
        const targetMateriId = SOAL_TO_MATERI[soal.id];
        return `
          <div class="review-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.8rem;">
              <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                <strong style="font-family:var(--font-serif);font-size:1.15rem;">Soal ${soal.nomor}</strong>
                <span class="badge badge-muted">${escapeHtml(soal.elemen)}</span>
                <span class="badge badge-gold">${soal.level} • ${escapeHtml(soal.levelNama)}</span>
              </div>
              <span class="badge ${benar ? 'badge-emerald' : 'badge-crimson'}">
                ${benar ? `${icon('check', 13)} Jawaban Tepat` : `${icon('x', 13)} Perlu Diulas`}
              </span>
            </div>
            <div style="margin-bottom:0.85rem;">${renderRichMath(soal.pertanyaan)}</div>
            <div class="feedback-box ${benar ? 'correct' : 'incorrect'}">
              <div><strong>Kunci Jawaban Resmi:</strong> ${escapeHtml(formatKunciLabel(soal))}</div>
              <div class="pembahasan-body">
                <strong>Pembahasan Langkah demi Langkah:</strong><br />
                ${renderRichMath(soal.pembahasan)}
              </div>
              ${
                targetMateriId
                  ? `<div class="feedback-footer">
                      <button type="button" class="btn btn-secondary btn-sm" data-action="open-topic-direct" data-topic="${targetMateriId}">
                        ${icon('book', 14)} <span>Pelajari Materi Terkait</span> ${icon('arrowRight', 14)}
                      </button>
                    </div>`
                  : ''
              }
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderLatihan() {
  if (state.quizMode === 'cbt' && state.cbtFinished) {
    return renderCbtResult();
  }

  // Layar pengantar sebelum mulai CBT
  if (state.quizMode === 'cbt' && !state.cbtStarted) {
    return `
      <div class="container view-fade">
        <div class="mode-banner">
          <div>
            <span class="eyebrow">Arena Evaluasi</span>
            <h1 class="display-title" style="font-size:1.65rem;margin-top:0.2rem;">Simulasi Ujian CBT TKA Matematika SMP</h1>
          </div>
          <div class="segmented-control" role="tablist">
            <button type="button" data-action="switch-quiz-mode" data-mode="latihan">Latihan Terbimbing</button>
            <button type="button" class="active" data-action="switch-quiz-mode" data-mode="cbt">Simulasi Ujian CBT</button>
          </div>
        </div>

        <div class="card" style="max-width:740px;margin:1.75rem auto;padding:clamp(1.75rem,4vw,2.75rem);">
          <span class="badge badge-gold" style="margin-bottom:0.85rem;">${icon('exam', 14)} ${escapeHtml(PAKET_SOAL_TAHAP_1.judul)}</span>
          <h2 class="display-title" style="font-size:clamp(1.5rem,3vw,2rem);margin-bottom:0.75rem;">
            Siap Memasuki Ruang Ujian Fokus?
          </h2>
          <p style="margin-bottom:1.35rem;font-size:0.97rem;">${escapeHtml(PAKET_SOAL_TAHAP_1.deskripsi)}</p>

          <div class="proses-list" style="margin-bottom:1.65rem;">
            <div class="proses-row"><strong>Komposisi Instrumen:</strong> ${DAFTAR_SOAL.length} butir soal (PG Sederhana, PGK MCMA, PGK Kategori Benar/Salah, serta 2 paket Soal Grup).</div>
            <div class="proses-row"><strong>Alokasi Waktu:</strong> ${PAKET_SOAL_TAHAP_1.durasiMenit} menit hitung mundur otomatis dalam mode layar fokus bebas distraksi.</div>
            <div class="proses-row"><strong>Standar Ketepatan:</strong> Untuk PGK MCMA &amp; Kategori, seluruh pernyataan harus dijawab sesuai kunci agar bernilai benar penuh.</div>
            <div class="proses-row"><strong>Rapor Diagnostik:</strong> Evaluasi per elemen materi &amp; level kognitif (L1, L2, L3) disertai pembahasan lengkap setelah ujian selesai.</div>
          </div>

          <button type="button" class="btn btn-primary" data-action="start-cbt">
            ${icon('clock', 17)}
            <span>Mulai Simulasi CBT (${PAKET_SOAL_TAHAP_1.durasiMenit} Menit)</span>
            ${icon('arrowRight', 16)}
          </button>
        </div>
      </div>
    `;
  }

  const questions = getFilteredQuestions();
  if (state.currentIndex >= questions.length) {
    state.currentIndex = 0;
  }
  const soal = questions[state.currentIndex];
  const isFlagged = Boolean(state.flaggedMap[soal.id]);
  const isChecked = state.quizMode === 'latihan' && Boolean(state.checkedMap[soal.id]);
  const answeredCount = questions.filter((q) => isQuestionAnswered(q, state.answers[q.id])).length;
  const pctAnswered = Math.round((answeredCount / questions.length) * 100);
  const targetMateriId = SOAL_TO_MATERI[soal.id];

  const bentukBadge =
    soal.bentuk === 'pg'
      ? 'Pilihan Ganda'
      : soal.bentuk === 'mcma'
        ? 'PGK • Pilih Lebih dari Satu'
        : 'PGK • Kategori Benar/Salah';

  const elemenChips = [
    { id: 'semua', label: `Semua (${DAFTAR_SOAL.length})`, ic: 'layers' },
    { id: 'bilangan', label: 'Bilangan', ic: 'numbers' },
    { id: 'aljabar', label: 'Aljabar', ic: 'algebra' },
    { id: 'geometri', label: 'Geometri', ic: 'geometry' },
    { id: 'data-peluang', label: 'Data & Peluang', ic: 'stats' },
  ];

  return `
    <div class="container view-fade">
      ${
        state.quizMode === 'cbt'
          ? `
        <div class="cbt-focus-bar">
          <div>
            <div style="font-size:0.72rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--gold-bright);font-weight:700;">Mode Ujian Fokus CBT</div>
            <div style="font-family:var(--font-serif);font-size:1.15rem;">${escapeHtml(PAKET_SOAL_TAHAP_1.judul)}</div>
          </div>

          <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;">
            <span style="font-size:0.84rem;color:rgba(248,245,238,0.8);">${answeredCount}/${questions.length} terjawab (${pctAnswered}%)</span>
            <div id="cbt-timer-pill" class="cbt-timer-pill ${state.cbtSecondsLeft <= 300 ? 'warning' : ''}">
              ${icon('clock', 16)}
              <span id="cbt-timer-display">${formatClock(state.cbtSecondsLeft)}</span>
            </div>
            <button type="button" class="btn btn-ghost-light btn-sm" data-action="ask-exit-cbt">Keluar</button>
            <button type="button" class="btn btn-gold btn-sm" data-action="ask-finish-cbt">Kumpulkan</button>
          </div>
        </div>
      `
          : `
        <div class="mode-banner">
          <div>
            <span class="eyebrow">Latihan Mandiri</span>
            <h1 class="display-title" style="font-size:1.6rem;margin-top:0.2rem;">Bank Soal &amp; Pembahasan Terbimbing</h1>
          </div>
          <div class="segmented-control" role="tablist">
            <button type="button" class="active" data-action="switch-quiz-mode" data-mode="latihan">Latihan Terbimbing</button>
            <button type="button" data-action="switch-quiz-mode" data-mode="cbt">Simulasi Ujian CBT</button>
          </div>
        </div>

        <div class="filter-bar" style="margin-bottom:1.25rem;">
          ${elemenChips
            .map(
              (c) => `
            <button
              type="button"
              class="chip-btn ${state.latihanFilter === c.id ? 'active' : ''}"
              data-action="filter-latihan"
              data-filter="${c.id}"
            >
              ${icon(c.ic, 14)}
              <span>${escapeHtml(c.label)}</span>
            </button>
          `
            )
            .join('')}
        </div>
      `
      }

      <div class="cbt-layout">
        <section class="cbt-question-card">
          <div class="q-meta-bar">
            <div style="display:flex;gap:0.55rem;flex-wrap:wrap;align-items:center;">
              <span class="q-number-heading">Butir ${state.currentIndex + 1} <span style="color:var(--ink-muted);font-weight:400;font-size:1rem;">dari ${questions.length}</span></span>
              <span class="badge badge-navy">${escapeHtml(bentukBadge)}</span>
            </div>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <span class="badge badge-muted">${escapeHtml(soal.elemen)}</span>
              <span class="badge badge-gold">${soal.level} • ${escapeHtml(soal.prosesBerpikir)}</span>
            </div>
          </div>

          ${
            soal.grup
              ? `
            <div class="stimulus-box">
              <div class="stimulus-title">${escapeHtml(soal.grup.judul)}</div>
              <div>${renderRichMath(soal.grup.wacana)}</div>
            </div>
          `
              : ''
          }

          <div class="q-stem">${renderRichMath(soal.pertanyaan)}</div>

          ${renderQuestionInput(soal, isChecked)}

          ${
            isChecked
              ? (() => {
                  const tepat = isAnswerCorrect(soal, state.answers[soal.id]);
                  return `
                    <div class="feedback-box ${tepat ? 'correct' : 'incorrect'}">
                      <div style="display:flex;align-items:center;gap:0.45rem;font-weight:700;font-size:0.98rem;">
                        ${tepat ? icon('check', 18) : icon('x', 18)}
                        <span>${tepat ? 'Tepat sekali! Penalaranmu sesuai kunci.' : 'Belum tepat — simak langkah penyelesaian berikut:'}</span>
                      </div>
                      <div style="margin-top:0.35rem;font-size:0.88rem;color:var(--ink-secondary);">
                        <strong>Kunci Resmi:</strong> ${escapeHtml(formatKunciLabel(soal))}
                      </div>
                      <div class="pembahasan-body">
                        ${renderRichMath(soal.pembahasan)}
                      </div>
                      ${
                        targetMateriId
                          ? `<div class="feedback-footer">
                              <button type="button" class="btn btn-secondary btn-sm" data-action="open-topic-direct" data-topic="${targetMateriId}">
                                ${icon('book', 14)} <span>Pelajari Materi Terkait</span> ${icon('arrowRight', 14)}
                              </button>
                            </div>`
                          : ''
                      }
                    </div>
                  `;
                })()
              : ''
          }

          <div class="cbt-actions">
            <button
              type="button"
              class="btn btn-secondary btn-sm"
              data-action="prev-q"
              ${state.currentIndex === 0 ? 'disabled' : ''}
            >
              ${icon('arrowLeft', 15)} <span>Sebelumnya</span>
            </button>

            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button
                type="button"
                class="btn btn-flag btn-sm ${isFlagged ? 'flagged' : ''}"
                data-action="toggle-flag"
                data-soal="${soal.id}"
              >
                ${icon('flag', 14)} <span>${isFlagged ? 'Ditandai Ragu' : 'Tandai Ragu'}</span>
              </button>

              ${
                state.quizMode === 'latihan'
                  ? `
                <button
                  type="button"
                  class="btn btn-emerald btn-sm"
                  data-action="check-latihan"
                  data-soal="${soal.id}"
                >
                  ${icon('check', 15)} <span>Periksa &amp; Pembahasan</span>
                </button>
              `
                  : ''
              }
            </div>

            ${
              state.currentIndex < questions.length - 1
                ? `<button type="button" class="btn btn-primary btn-sm" data-action="next-q"><span>Selanjutnya</span> ${icon('arrowRight', 15)}</button>`
                : state.quizMode === 'cbt'
                  ? `<button type="button" class="btn btn-emerald btn-sm" data-action="ask-finish-cbt">${icon('check', 15)} <span>Kumpulkan Ujian</span></button>`
                  : `<button type="button" class="btn btn-secondary btn-sm" data-action="jump-q" data-index="0">${icon('refresh', 14)} <span>Ke Nomor 1</span></button>`
            }
          </div>

          <div class="shortcut-hint">
            ${icon('keyboard', 14)}
            <span>Pintasan:</span>
            <span class="kbd">←</span><span class="kbd">→</span> pindah soal
            ${soal.bentuk === 'pg' ? '• <span class="kbd">A</span>–<span class="kbd">D</span> pilih opsi' : ''}
            • <span class="kbd">F</span> ragu-ragu
            ${state.quizMode === 'latihan' ? '• <span class="kbd">Enter</span> periksa jawaban' : ''}
          </div>
        </section>

        <aside class="cbt-sidepanel" aria-label="Navigasi Nomor Soal">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="display:inline-flex;align-items:center;gap:0.4rem;font-size:0.9rem;">
              ${icon('grid', 15)} <span>Navigasi Nomor</span>
            </strong>
            <span style="font-size:0.78rem;color:var(--ink-muted);font-family:var(--font-mono);">${answeredCount}/${questions.length}</span>
          </div>

          <div class="progress-track" style="margin-top:0.55rem;">
            <div class="progress-fill emerald" style="width:${pctAnswered}%"></div>
          </div>

          <div class="num-grid">
            ${questions
              .map((q, idx) => {
                const ans = isQuestionAnswered(q, state.answers[q.id]);
                const flg = Boolean(state.flaggedMap[q.id]);
                const cls = [
                  'num-btn',
                  idx === state.currentIndex ? 'current' : '',
                  flg ? 'flagged' : ans ? 'answered' : '',
                ]
                  .filter(Boolean)
                  .join(' ');
                return `
                  <button type="button" class="${cls}" data-action="jump-q" data-index="${idx}" aria-label="Soal nomor ${idx + 1}">
                    ${idx + 1}
                  </button>
                `;
              })
              .join('')}
          </div>

          <div class="legend-grid">
            <div class="legend-item"><span class="legend-swatch answered"></span> <span>Sudah dijawab</span></div>
            <div class="legend-item"><span class="legend-swatch flagged"></span> <span>Ditandai ragu-ragu</span></div>
            <div class="legend-item"><span class="legend-swatch"></span> <span>Belum dijawab</span></div>
          </div>

          ${
            state.quizMode === 'cbt'
              ? `
            <button type="button" class="btn btn-primary" style="width:100%;" data-action="ask-finish-cbt">
              ${icon('check', 16)} <span>Kumpulkan Ujian CBT</span>
            </button>
          `
              : `
            <button type="button" class="btn btn-secondary btn-sm" style="width:100%;" data-action="ask-reset-latihan">
              ${icon('refresh', 14)} <span>Reset Jawaban Latihan</span>
            </button>
          `
          }
        </aside>
      </div>
    </div>
  `;
}

// ==================== MODAL & CHROME SYNC ====================
function renderModal() {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;
  if (!state.modal) {
    modalRoot.innerHTML = '';
    return;
  }
  const m = state.modal;
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="close-modal-backdrop" role="dialog" aria-modal="true">
      <div class="modal-card">
        <h3>${escapeHtml(m.title)}</h3>
        <p>${escapeHtml(m.body)}</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-action="close-modal">${escapeHtml(m.cancelLabel)}</button>
          <button type="button" class="btn btn-primary btn-sm" data-action="${escapeHtml(m.confirmAction)}">${escapeHtml(m.confirmLabel)}</button>
        </div>
      </div>
    </div>
  `;
}

function syncChrome() {
  // Mode fokus CBT
  const inCbtExam = state.view === 'latihan' && state.quizMode === 'cbt' && state.cbtStarted && !state.cbtFinished;
  document.body.classList.toggle('cbt-focus-mode', inCbtExam);

  // Sync tombol tema
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.innerHTML = state.theme === 'dark' ? icon('sun', 18) : icon('moon', 18);
    themeBtn.title = state.theme === 'dark' ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Malam (Night Reading)';
  }

  // Sync nav desktop & mobile dock
  document.querySelectorAll('.nav-btn, .dock-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.nav === state.view);
  });
}

function render(preserveInputId = null) {
  const root = document.getElementById('app-root');
  if (!root) return;

  let caretPos = null;
  if (preserveInputId) {
    const activeInput = document.getElementById(preserveInputId);
    if (activeInput) caretPos = activeInput.selectionStart;
  }

  syncChrome();

  if (state.view === 'beranda') {
    root.innerHTML = renderBeranda();
  } else if (state.view === 'kerangka') {
    root.innerHTML = renderKerangka();
  } else if (state.view === 'materi') {
    root.innerHTML = renderMateri();
  } else if (state.view === 'latihan') {
    root.innerHTML = renderLatihan();
  }

  renderModal();

  if (preserveInputId) {
    const newInput = document.getElementById(preserveInputId);
    if (newInput) {
      newInput.focus();
      if (caretPos !== null) {
        newInput.setSelectionRange(caretPos, caretPos);
      }
    }
  }
}

function setView(newView) {
  state.view = newView;
  window.location.hash = newView;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== EVENT LISTENERS ====================
document.addEventListener('click', (e) => {
  const navEl = e.target.closest('[data-nav]');
  if (navEl) {
    e.preventDefault();
    setView(navEl.dataset.nav);
    return;
  }

  const actionEl = e.target.closest('[data-action]');
  if (!actionEl) return;

  const action = actionEl.dataset.action;

  if (action === 'toggle-theme') {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    try {
      localStorage.setItem(THEME_KEY, state.theme);
    } catch {}
    syncChrome();
    showToast(state.theme === 'dark' ? 'Mode Malam diaktifkan' : 'Mode Terang diaktifkan');
  } else if (action === 'go-view') {
    setView(actionEl.dataset.view);
  } else if (action === 'jump-materi-elemen') {
    const elemen = actionEl.dataset.elemen;
    state.materiFilter = elemen;
    state.materiQuery = '';
    const first = DAFTAR_MATERI.find((m) => m.elemenId === elemen);
    if (first) state.activeTopicId = first.id;
    state.showContohLangkah = false;
    setView('materi');
  } else if (action === 'open-topic-direct') {
    const topicId = actionEl.dataset.topic;
    const found = DAFTAR_MATERI.find((m) => m.id === topicId);
    if (found) {
      state.materiFilter = 'semua';
      state.materiQuery = '';
      state.activeTopicId = found.id;
      state.showContohLangkah = false;
      setView('materi');
      showToast(`Membuka modul: ${found.kodeSub}`);
    }
  } else if (action === 'jump-soal-elemen') {
    stopCbtTimer();
    state.quizMode = 'latihan';
    state.cbtStarted = false;
    state.cbtFinished = false;
    state.latihanFilter = actionEl.dataset.elemen;
    state.currentIndex = 0;
    setView('latihan');
  } else if (action === 'clear-kerangka-search') {
    state.kerangkaQuery = '';
    render();
  } else if (action === 'clear-materi-search') {
    state.materiQuery = '';
    state.materiFilter = 'semua';
    render();
  } else if (action === 'filter-materi') {
    state.materiFilter = actionEl.dataset.filter;
    state.showContohLangkah = false;
    render();
  } else if (action === 'select-topic') {
    state.activeTopicId = actionEl.dataset.topic;
    state.showContohLangkah = false;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (action === 'set-font') {
    const f = actionEl.dataset.font;
    if (['sm', 'md', 'lg'].includes(f)) {
      state.readerFont = f;
      try {
        localStorage.setItem(FONT_KEY, f);
      } catch {}
      render();
    }
  } else if (action === 'toggle-contoh') {
    state.showContohLangkah = !state.showContohLangkah;
    render();
  } else if (action === 'toggle-topic-done') {
    const id = actionEl.dataset.topic;
    const idx = state.progress.completedTopics.indexOf(id);
    if (idx >= 0) {
      state.progress.completedTopics.splice(idx, 1);
      showToast('Status selesai dibatalkan');
    } else {
      state.progress.completedTopics.push(id);
      showToast('Bagus! Modul ditandai selesai dipelajari');
    }
    saveProgress();
    render();
  } else if (action === 'switch-quiz-mode') {
    const mode = actionEl.dataset.mode;
    stopCbtTimer();
    state.quizMode = mode;
    state.cbtStarted = false;
    state.cbtFinished = false;
    state.currentIndex = 0;
    render();
  } else if (action === 'start-cbt') {
    startCbtSession();
  } else if (action === 'ask-finish-cbt') {
    openSubmitCbtModal();
  } else if (action === 'confirm-finish-cbt') {
    finishCbtSession();
  } else if (action === 'ask-exit-cbt') {
    openExitCbtModal();
  } else if (action === 'confirm-exit-cbt') {
    stopCbtTimer();
    state.modal = null;
    state.quizMode = 'latihan';
    state.cbtStarted = false;
    state.cbtFinished = false;
    state.currentIndex = 0;
    render();
    showToast('Sesi simulasi CBT diakhiri');
  } else if (action === 'ask-reset-latihan') {
    openResetLatihanModal();
  } else if (action === 'confirm-reset-latihan') {
    state.modal = null;
    state.answers = {};
    state.checkedMap = {};
    state.flaggedMap = {};
    state.currentIndex = 0;
    render();
    showToast('Jawaban latihan telah dibersihkan');
  } else if (action === 'close-modal') {
    state.modal = null;
    renderModal();
  } else if (action === 'close-modal-backdrop' && e.target === actionEl) {
    state.modal = null;
    renderModal();
  } else if (action === 'filter-latihan') {
    state.latihanFilter = actionEl.dataset.filter;
    state.currentIndex = 0;
    render();
  } else if (action === 'prev-q') {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  } else if (action === 'next-q') {
    const questions = getFilteredQuestions();
    if (state.currentIndex < questions.length - 1) {
      state.currentIndex += 1;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  } else if (action === 'jump-q') {
    state.currentIndex = Number(actionEl.dataset.index) || 0;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (action === 'toggle-flag') {
    const id = actionEl.dataset.soal;
    state.flaggedMap[id] = !state.flaggedMap[id];
    render();
  } else if (action === 'check-latihan') {
    const id = actionEl.dataset.soal;
    const soal = DAFTAR_SOAL.find((s) => s.id === id);
    if (!soal) return;
    if (!isQuestionAnswered(soal, state.answers[id])) {
      showToast('Pilih jawaban terlebih dahulu sebelum memeriksa');
      return;
    }
    state.checkedMap[id] = true;
    if (isAnswerCorrect(soal, state.answers[id])) {
      if (!state.progress.practicedIds.includes(id)) {
        state.progress.practicedIds.push(id);
        saveProgress();
      }
    }
    render();
  }
});

document.addEventListener('input', (e) => {
  const el = e.target;
  const action = el.dataset.action;
  if (action === 'search-materi') {
    state.materiQuery = el.value;
    render('materi-search');
  } else if (action === 'search-kerangka') {
    state.kerangkaQuery = el.value;
    render('kerangka-search');
  }
});

document.addEventListener('change', (e) => {
  const el = e.target;
  const action = el.dataset.action;
  if (!action) return;

  const soalId = el.dataset.soal;
  if (action === 'answer-pg') {
    state.answers[soalId] = el.value;
    delete state.checkedMap[soalId];
    render();
  } else if (action === 'answer-mcma') {
    const prev = Array.isArray(state.answers[soalId]) ? [...state.answers[soalId]] : [];
    if (el.checked) {
      if (!prev.includes(el.value)) prev.push(el.value);
    } else {
      const idx = prev.indexOf(el.value);
      if (idx >= 0) prev.splice(idx, 1);
    }
    state.answers[soalId] = prev;
    delete state.checkedMap[soalId];
    render();
  } else if (action === 'answer-kategori') {
    const pId = el.dataset.pernyataan;
    const prev =
      state.answers[soalId] && typeof state.answers[soalId] === 'object'
        ? { ...state.answers[soalId] }
        : {};
    prev[pId] = el.value;
    state.answers[soalId] = prev;
    delete state.checkedMap[soalId];
    render();
  }
});

// Pintasan Keyboard untuk pengalaman CBT yang nyaman
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.modal) {
    state.modal = null;
    renderModal();
    return;
  }

  if (state.modal) return;
  const tag = (e.target && e.target.tagName) || '';
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) && e.target.type !== 'radio' && e.target.type !== 'checkbox') {
    return;
  }

  const inQuizActive =
    state.view === 'latihan' &&
    (state.quizMode === 'latihan' || (state.quizMode === 'cbt' && state.cbtStarted && !state.cbtFinished));

  if (!inQuizActive) return;

  const questions = getFilteredQuestions();
  const soal = questions[state.currentIndex];
  if (!soal) return;

  if (e.key === 'ArrowRight' && state.currentIndex < questions.length - 1) {
    e.preventDefault();
    state.currentIndex += 1;
    render();
  } else if (e.key === 'ArrowLeft' && state.currentIndex > 0) {
    e.preventDefault();
    state.currentIndex -= 1;
    render();
  } else if (e.key.toLowerCase() === 'f') {
    e.preventDefault();
    state.flaggedMap[soal.id] = !state.flaggedMap[soal.id];
    render();
  } else if (soal.bentuk === 'pg' && ['a', 'b', 'c', 'd'].includes(e.key.toLowerCase())) {
    const keyUpper = e.key.toUpperCase();
    if (soal.opsi.some((o) => o.id === keyUpper)) {
      state.answers[soal.id] = keyUpper;
      delete state.checkedMap[soal.id];
      render();
    }
  } else if (e.key === 'Enter' && state.quizMode === 'latihan') {
    if (isQuestionAnswered(soal, state.answers[soal.id])) {
      state.checkedMap[soal.id] = true;
      if (isAnswerCorrect(soal, state.answers[soal.id]) && !state.progress.practicedIds.includes(soal.id)) {
        state.progress.practicedIds.push(soal.id);
        saveProgress();
      }
      render();
    }
  }
});

// Inisialisasi ikon mobile dock & aplikasi
function initDockIcons() {
  document.querySelectorAll('[data-dock-icon]').forEach((btn) => {
    const slot = btn.querySelector('.dock-icon');
    if (slot) slot.innerHTML = icon(btn.dataset.dockIcon, 20);
  });
}

function initApp() {
  initDockIcons();
  const hash = window.location.hash.replace('#', '');
  if (['beranda', 'kerangka', 'materi', 'latihan'].includes(hash)) {
    state.view = hash;
  }
  render();
  if (!window.katex) {
    window.addEventListener('load', () => render(), { once: true });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
