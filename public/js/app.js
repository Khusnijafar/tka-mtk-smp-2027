import {
  INFO_TKA,
  LEVEL_KOGNITIF,
  MATRIKS_ASESMEN,
  ROADMAP_PENGEMBANGAN,
} from './data/kerangka.js';
import { DAFTAR_MATERI } from './data/materi.js';
import { PAKET_SOAL_TAHAP_1, DAFTAR_SOAL } from './data/soal.js';

const STORAGE_KEY = 'siaptka_mtk_smp_2027_v1';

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
    // Abaikan jika mode privat penuh
  }
}

const state = {
  view: 'beranda', // 'beranda' | 'kerangka' | 'materi' | 'latihan'
  progress: loadProgress(),

  // State Ruang Materi
  materiFilter: 'semua',
  activeTopicId: DAFTAR_MATERI[0].id,
  showContohLangkah: false,

  // State Latihan & Simulasi CBT
  quizMode: 'latihan', // 'latihan' | 'cbt'
  latihanFilter: 'semua',
  currentIndex: 0,
  answers: {}, // { [soalId]: 'A' | ['p1','p2'] | { s1: 'Benar', ... } }
  checkedMap: {}, // Mode latihan: { [soalId]: true }
  flaggedMap: {}, // { [soalId]: true }
  cbtStarted: false,
  cbtFinished: false,
  cbtSecondsLeft: PAKET_SOAL_TAHAP_1.durasiMenit * 60,
  cbtTimerId: null,
};

// Utilitas format teks + KaTeX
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

// Evaluasi jawaban soal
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
  if (soal.bentuk === 'pg') {
    return ans === soal.kunci;
  }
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
      .map((o, i) => (soal.kunci.includes(o.id) ? `Pernyataan ${i + 1}` : null))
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
  state.cbtSecondsLeft = PAKET_SOAL_TAHAP_1.durasiMenit * 60;

  state.cbtTimerId = setInterval(() => {
    state.cbtSecondsLeft -= 1;
    const timerEl = document.getElementById('cbt-timer-display');
    const timerBox = document.getElementById('cbt-timer-box');
    if (timerEl) timerEl.textContent = formatClock(Math.max(0, state.cbtSecondsLeft));
    if (timerBox && state.cbtSecondsLeft <= 300) timerBox.classList.add('warning');

    if (state.cbtSecondsLeft <= 0) {
      finishCbtSession();
    }
  }, 1000);

  render();
}

function finishCbtSession() {
  stopCbtTimer();
  state.cbtFinished = true;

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

// ================= RENDER TIAP HALAMAN =================

function renderBeranda() {
  const totalMateri = DAFTAR_MATERI.length;
  const selesaiMateri = state.progress.completedTopics.length;
  const persenMateri = Math.round((selesaiMateri / totalMateri) * 100);
  const soalDikuasai = state.progress.practicedIds.length;
  const skorTerbaik =
    state.progress.bestScore !== null ? `${state.progress.bestScore}` : '—';

  return `
    <div class="container">
      <section class="hero-card">
        <div class="hero-pill">🎯 Persiapan Menuju TKA SMP/MTs 2027 • Rilis Tahap 1</div>
        <h1>Belajar Konsep &amp; Latihan Soal TKA Matematika SMP 2027 Secara Bertahap</h1>
        <p>
          Disusun khusus berdasarkan kerangka resmi <strong>Pusmendik Kemendikdasmen (${escapeHtml(INFO_TKA.dasarHukum)})</strong>.
          Pahami ringkasan materi ber-rumus jelas, kuasai trik penalaran, dan uji kesiapanmu lewat simulasi CBT 3 format soal asli.
        </p>
        <div class="hero-actions">
          <button type="button" class="btn btn-emerald" data-action="go-view" data-view="materi">
            📚 Mulai Belajar Materi
          </button>
          <button type="button" class="btn btn-secondary" data-action="go-view" data-view="latihan">
            💻 Coba Latihan &amp; Simulasi CBT
          </button>
          <button type="button" class="btn btn-secondary" data-action="go-view" data-view="kerangka">
            🧭 Lihat Kisi-Kisi 2027
          </button>
        </div>
      </section>

      <section class="stats-grid" aria-label="Ringkasan Progres Belajar">
        <div class="stat-card">
          <div class="stat-label">Progres Modul Materi</div>
          <div class="stat-value">${selesaiMateri}/${totalMateri}</div>
          <div class="stat-note">${persenMateri}% topik Tahap 1 selesai dipelajari</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Soal dijawab Benar</div>
          <div class="stat-value">${soalDikuasai}/${DAFTAR_SOAL.length}</div>
          <div class="stat-note">Dari paket latihan lintas elemen</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Skor Simulasi CBT Terbaik</div>
          <div class="stat-value">${skorTerbaik}</div>
          <div class="stat-note">${state.progress.bestScore !== null ? 'Skala 0–100 pada Mode Ujian CBT' : 'Belum mengikuti Mode Ujian CBT'}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Cakupan Kurikulum</div>
          <div class="stat-value">4 Elemen</div>
          <div class="stat-note">10 Sub-elemen &amp; 12 Proses Berpikir</div>
        </div>
      </section>

      <div class="section-head">
        <div>
          <h2>4 Elemen Utama TKA Matematika SMP</h2>
          <p class="section-sub">Klik elemen untuk langsung membuka bahan materi atau soal latihannya.</p>
        </div>
      </div>

      <div class="cards-grid-2">
        ${MATRIKS_ASESMEN.map((el) => {
          const badgeClass =
            el.statusTahap === 'lengkap'
              ? 'badge-emerald'
              : el.statusTahap === 'sebagian'
                ? 'badge-blue'
                : 'badge-amber';
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;margin-bottom:0.6rem;">
                <span style="font-size:1.5rem;">${el.ikon}</span>
                <span class="badge ${badgeClass}">${escapeHtml(el.tahapRilis)}</span>
              </div>
              <h3>Elemen ${el.nomor}: ${escapeHtml(el.elemen)}</h3>
              <p style="margin-bottom:0.9rem;">
                Memuat <strong>${el.subElemen.length} sub-elemen</strong>:
                ${el.subElemen.map((s) => escapeHtml(s.nama)).join(', ')}.
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
                <button type="button" class="btn btn-secondary btn-sm" data-action="jump-materi-elemen" data-elemen="${el.id}">
                  Buka Materi
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-action="jump-soal-elemen" data-elemen="${el.id}">
                  Latihan Soal
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="section-head">
        <div>
          <h2>Kenali 3 Bentuk Soal Resmi TKA Pusmendik</h2>
          <p class="section-sub">Ketiga format ini sudah disimulasikan penuh di menu Latihan &amp; CBT.</p>
        </div>
      </div>

      <div class="cards-grid-3">
        ${INFO_TKA.bentukSoal
          .map(
            (b) => `
          <div class="card">
            <span class="badge badge-blue" style="margin-bottom:0.55rem;">${b.ikon} ${escapeHtml(b.kode)}</span>
            <h3>${escapeHtml(b.nama)}</h3>
            <p>${escapeHtml(b.deskripsi)}</p>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="section-head">
        <div>
          <h2>Peta Jalan Pengembangan Bertahap Menuju 2027</h2>
          <p class="section-sub">Materi dan bank soal diperluas secara bertahap agar terstruktur dan mendalam.</p>
        </div>
      </div>

      <div class="roadmap-list">
        ${ROADMAP_PENGEMBANGAN.map((rm) => {
          const badge =
            rm.status === 'aktif'
              ? '<span class="badge badge-emerald">Sedang Aktif</span>'
              : rm.status === 'berikutnya'
                ? '<span class="badge badge-blue">Tahap Berikutnya</span>'
                : '<span class="badge badge-slate">Terjadwal</span>';
          return `
            <div class="roadmap-card ${rm.status === 'aktif' ? 'aktif' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
                <strong>${escapeHtml(rm.tahap)}</strong>
                ${badge}
              </div>
              <div style="font-weight:700;font-size:0.95rem;">${escapeHtml(rm.judul)}</div>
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
  return `
    <div class="container">
      <div class="card" style="margin-bottom:1.5rem;">
        <span class="badge badge-blue" style="margin-bottom:0.5rem;">Acuan Resmi: ${escapeHtml(INFO_TKA.dasarHukum)}</span>
        <h1 style="margin:0 0 0.5rem;font-size:1.6rem;">Kisi-Kisi &amp; Matriks Asesmen TKA Matematika SMP 2027</h1>
        <p>${escapeHtml(INFO_TKA.ringkasanTujuan)}</p>
        <div style="margin-top:0.9rem;display:flex;flex-wrap:wrap;gap:0.45rem;">
          ${INFO_TKA.limaKemampuan
            .map((k) => `<span class="badge badge-slate">✓ ${escapeHtml(k)}</span>`)
            .join('')}
        </div>
      </div>

      <div class="section-head">
        <div>
          <h2>3 Level Kognitif &amp; 12 Proses Berpikir</h2>
          <p class="section-sub">Setiap sub-elemen materi dapat diujikan pada satu atau beberapa level kognitif berikut.</p>
        </div>
      </div>

      <div class="cards-grid-3" style="margin-bottom:2rem;">
        ${LEVEL_KOGNITIF.map((lvl) => {
          const badgeCls =
            lvl.warna === 'emerald'
              ? 'badge-emerald'
              : lvl.warna === 'blue'
                ? 'badge-blue'
                : 'badge-amber';
          return `
            <div class="card">
              <span class="badge ${badgeCls}" style="margin-bottom:0.5rem;">Level ${lvl.level} (${lvl.kode})</span>
              <h3>${escapeHtml(lvl.nama)}</h3>
              <p style="font-size:0.84rem;margin-bottom:0.5rem;"><em>${escapeHtml(lvl.istilahAsing)}</em> — ${escapeHtml(lvl.ringkasan)}</p>
              <div class="proses-list">
                ${lvl.prosesBerpikir
                  .map(
                    (p) => `
                  <div class="proses-row">
                    <strong>${escapeHtml(p.nama)}:</strong> ${escapeHtml(p.deskripsi)}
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
          <h2>Matriks Asesmen Lengkap (4 Elemen &amp; 10 Sub-elemen)</h2>
          <p class="section-sub">Irisan materi Kurikulum 2013 dan Kurikulum Merdeka untuk jenjang SMP/MTs/Sederajat.</p>
        </div>
      </div>

      ${MATRIKS_ASESMEN.map(
        (el) => `
        <div class="elemen-block">
          <div class="elemen-header">
            <h3 class="elemen-title">
              <span>${el.ikon}</span>
              <span>${el.nomor}. Elemen ${escapeHtml(el.elemen)}</span>
            </h3>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary btn-sm" data-action="jump-materi-elemen" data-elemen="${el.id}">
                📚 Buka Materi
              </button>
              <button type="button" class="btn btn-primary btn-sm" data-action="jump-soal-elemen" data-elemen="${el.id}">
                ✍️ Latihan Soal
              </button>
            </div>
          </div>

          <div class="subelemen-grid">
            ${el.subElemen
              .map(
                (sub) => `
              <div class="subelemen-item">
                <h4><span class="badge badge-slate" style="margin-right:0.4rem;">${escapeHtml(sub.kode)}</span> ${escapeHtml(sub.nama)}</h4>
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
      `
      ).join('')}
    </div>
  `;
}

function renderMateri() {
  const filteredTopics =
    state.materiFilter === 'semua'
      ? DAFTAR_MATERI
      : DAFTAR_MATERI.filter((m) => m.elemenId === state.materiFilter);

  const currentTopic =
    filteredTopics.find((m) => m.id === state.activeTopicId) ||
    filteredTopics[0] ||
    DAFTAR_MATERI[0];

  if (currentTopic && currentTopic.id !== state.activeTopicId) {
    state.activeTopicId = currentTopic.id;
  }

  const idxInFiltered = filteredTopics.findIndex((m) => m.id === currentTopic.id);
  const prevTopic = idxInFiltered > 0 ? filteredTopics[idxInFiltered - 1] : null;
  const nextTopic =
    idxInFiltered >= 0 && idxInFiltered < filteredTopics.length - 1
      ? filteredTopics[idxInFiltered + 1]
      : null;

  const isCompleted = state.progress.completedTopics.includes(currentTopic.id);

  const filterChips = [
    { id: 'semua', label: `Semua Topik (${DAFTAR_MATERI.length})` },
    { id: 'bilangan', label: '🔢 Bilangan Real' },
    { id: 'aljabar', label: '📐 Aljabar' },
    { id: 'geometri', label: '📏 Geometri & Pengukuran' },
    { id: 'data-peluang', label: '📊 Data & Peluang' },
  ];

  return `
    <div class="container">
      <div class="section-head" style="margin-top:0;">
        <div>
          <h1 style="margin:0;font-size:1.55rem;">Ruang Materi Persiapan TKA SMP 2027</h1>
          <p class="section-sub">Pelajari konsep inti, rumus cepat, serta strategi menghadapi soal penalaran.</p>
        </div>
      </div>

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
            ${escapeHtml(c.label)}
          </button>
        `
          )
          .join('')}
      </div>

      <div class="materi-layout">
        <aside class="materi-sidebar" aria-label="Daftar Topik Materi">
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
                    <span class="topic-item-meta">${escapeHtml(m.elemenNama)} • ~${m.estimasiMenit} mnt • ${m.statusModul === 'lengkap' ? 'Modul Lengkap' : 'Ringkasan Awal'}</span>
                  </div>
                  ${done ? '<span class="done-dot" title="Sudah dipelajari">✓</span>' : ''}
                </button>
              `;
            })
            .join('')}
        </aside>

        <article class="materi-reader">
          <div class="reader-top">
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
              <span class="badge badge-blue">${escapeHtml(currentTopic.elemenNama)} (${escapeHtml(currentTopic.kodeSub)})</span>
              <span class="badge ${currentTopic.statusModul === 'lengkap' ? 'badge-emerald' : 'badge-amber'}">
                ${currentTopic.statusModul === 'lengkap' ? 'Modul Lengkap Tahap 1' : 'Ringkasan Rumus Esensial'}
              </span>
              <span class="badge badge-slate">⏱ ~${currentTopic.estimasiMenit} menit</span>
            </div>

            <button
              type="button"
              class="btn btn-sm ${isCompleted ? 'btn-emerald' : 'btn-secondary'}"
              data-action="toggle-topic-done"
              data-topic="${currentTopic.id}"
            >
              ${isCompleted ? '✓ Selesai Dipelajari' : 'Tandai Selesai'}
            </button>
          </div>

          <h2>${escapeHtml(currentTopic.judul)}</h2>
          <p style="color:var(--text-muted);margin:0;">${escapeHtml(currentTopic.ringkasan)}</p>

          <div class="poin-box">
            <h3>📌 Konsep &amp; Rumus Kunci</h3>
            <ul>
              ${currentTopic.poinKunci.map((p) => `<li>${renderRichMath(p)}</li>`).join('')}
            </ul>
          </div>

          <div class="tips-callout">
            <strong>💡 Tips Penalaran &amp; Waspada Jebakan Soal:</strong><br />
            ${renderRichMath(currentTopic.tipsPenalaran)}
          </div>

          <div class="contoh-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
              <strong>📝 Contoh Soal Terbimbing</strong>
              <button type="button" class="btn btn-secondary btn-sm" data-action="toggle-contoh">
                ${state.showContohLangkah ? 'Sembunyikan Pembahasan' : 'Lihat Langkah Penyelesaian'}
              </button>
            </div>
            <div style="margin-top:0.65rem;">
              ${renderRichMath(currentTopic.contohTerbimbing.soal)}
            </div>
            ${
              state.showContohLangkah
                ? `
              <div class="contoh-langkah">
                <strong>Langkah Penyelesaian:</strong>
                <ol style="margin:0.45rem 0 0;padding-left:1.2rem;">
                  ${currentTopic.contohTerbimbing.langkah
                    .map((l) => `<li style="margin-top:0.35rem;">${renderRichMath(l)}</li>`)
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
                  ? `<button type="button" class="btn btn-secondary btn-sm" data-action="select-topic" data-topic="${prevTopic.id}">← Topik Sebelumnya</button>`
                  : ''
              }
              ${
                nextTopic
                  ? `<button type="button" class="btn btn-primary btn-sm" data-action="select-topic" data-topic="${nextTopic.id}">Topik Berikutnya →</button>`
                  : ''
              }
            </div>
            <button
              type="button"
              class="btn btn-secondary btn-sm"
              data-action="jump-soal-elemen"
              data-elemen="${currentTopic.elemenId}"
            >
              ✍️ Latihan Soal ${escapeHtml(currentTopic.elemenNama)}
            </button>
          </div>
        </article>
      </div>
    </div>
  `;
}

function renderQuestionInput(soal) {
  const currentAns = state.answers[soal.id];

  if (soal.bentuk === 'pg') {
    return `
      <div class="options-stack" role="radiogroup" aria-label="Pilihan Jawaban">
        ${soal.opsi
          .map((o) => {
            const checked = currentAns === o.id;
            return `
              <label class="option-label ${checked ? 'selected' : ''}">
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
      <div style="margin-bottom:0.55rem;font-size:0.85rem;color:var(--primary);font-weight:700;">
        ☑ Pilihan Ganda Kompleks (MCMA): Centang semua pernyataan yang benar (bisa lebih dari satu).
      </div>
      <div class="options-stack">
        ${soal.opsi
          .map((o, idx) => {
            const checked = selectedArr.includes(o.id);
            return `
              <label class="option-label ${checked ? 'selected' : ''}">
                <input
                  type="checkbox"
                  value="${o.id}"
                  ${checked ? 'checked' : ''}
                  data-action="answer-mcma"
                  data-soal="${soal.id}"
                />
                <span class="option-key">(${idx + 1})</span>
                <span>${renderRichMath(o.teks)}</span>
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
      <div style="margin-bottom:0.55rem;font-size:0.85rem;color:var(--primary);font-weight:700;">
        ⇄ Pilihan Ganda Kompleks Kategori: Pilih Benar atau Salah pada setiap baris pernyataan!
      </div>
      <div style="overflow-x:auto;">
        <table class="kategori-table">
          <thead>
            <tr>
              <th>Pernyataan</th>
              <th class="center">Benar</th>
              <th class="center">Salah</th>
            </tr>
          </thead>
          <tbody>
            ${soal.pernyataan
              .map(
                (p, idx) => `
              <tr>
                <td><strong>(${idx + 1})</strong> ${renderRichMath(p.teks)}</td>
                <td class="center">
                  <input
                    type="radio"
                    name="kat-${soal.id}-${p.id}"
                    value="Benar"
                    aria-label="Pernyataan ${idx + 1} Benar"
                    ${mapAns[p.id] === 'Benar' ? 'checked' : ''}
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
                    ${mapAns[p.id] === 'Salah' ? 'checked' : ''}
                    data-action="answer-kategori"
                    data-soal="${soal.id}"
                    data-pernyataan="${p.id}"
                  />
                </td>
              </tr>
            `
              )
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
    L1: { nama: 'Level 1: Pengetahuan & Pemahaman', benar: 0, total: 0 },
    L2: { nama: 'Level 2: Aplikasi', benar: 0, total: 0 },
    L3: { nama: 'Level 3: Penalaran', benar: 0, total: 0 },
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

  return `
    <div class="container">
      <div class="score-banner">
        <span class="hero-pill">Hasil Evaluasi Simulasi CBT TKA Matematika SMP</span>
        <div class="score-big">${skor}</div>
        <div style="font-size:1.05rem;opacity:0.92;margin-bottom:1.25rem;">
          Menjawab benar <strong>${totalBenar} dari ${DAFTAR_SOAL.length} soal</strong> • Durasi pengerjaan: <strong>${formatClock(waktuTerpakai)}</strong>
        </div>
        <div style="display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-emerald" data-action="start-cbt">
            🔄 Ulangi Simulasi CBT
          </button>
          <button type="button" class="btn btn-secondary" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3);" data-action="switch-quiz-mode" data-mode="latihan">
            📖 Kembali ke Mode Latihan
          </button>
        </div>
      </div>

      <div class="cards-grid-2" style="margin-bottom:2rem;">
        <div class="card">
          <h3>📊 Penguasaan per Elemen Materi</h3>
          <div class="proses-list">
            ${Object.entries(statsElemen)
              .map(([nama, st]) => {
                const pct = Math.round((st.benar / st.total) * 100);
                return `
                  <div class="proses-row" style="display:flex;justify-content:space-between;align-items:center;">
                    <span><strong>${escapeHtml(nama)}</strong></span>
                    <span class="badge ${pct >= 75 ? 'badge-emerald' : pct >= 50 ? 'badge-blue' : 'badge-amber'}">
                      ${st.benar}/${st.total} (${pct}%)
                    </span>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="card">
          <h3>🧠 Penguasaan per Level Kognitif</h3>
          <div class="proses-list">
            ${Object.values(statsLevel)
              .map((st) => {
                const pct = st.total > 0 ? Math.round((st.benar / st.total) * 100) : 0;
                return `
                  <div class="proses-row" style="display:flex;justify-content:space-between;align-items:center;">
                    <span><strong>${escapeHtml(st.nama)}</strong></span>
                    <span class="badge ${pct >= 75 ? 'badge-emerald' : pct >= 50 ? 'badge-blue' : 'badge-amber'}">
                      ${st.benar}/${st.total} (${pct}%)
                    </span>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>

      <div class="section-head">
        <div>
          <h2>Pembahasan Lengkap Seluruh Soal (Nomor 1–${DAFTAR_SOAL.length})</h2>
          <p class="section-sub">Pelajari langkah penyelesaian tiap soal untuk memperkuat penalaran matematismu.</p>
        </div>
      </div>

      ${DAFTAR_SOAL.map((soal) => {
        const benar = isAnswerCorrect(soal, state.answers[soal.id]);
        return `
          <div class="review-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.65rem;">
              <div>
                <strong>Soal ${soal.nomor}</strong> •
                <span class="badge badge-slate">${escapeHtml(soal.elemen)}: ${escapeHtml(soal.subElemen)}</span>
                <span class="badge badge-blue">${soal.level} — ${escapeHtml(soal.levelNama)}</span>
              </div>
              <span class="badge ${benar ? 'badge-emerald' : 'badge-amber'}">
                ${benar ? '✓ Jawaban Tepat' : '✗ Perlu Dipelajari Lagi'}
              </span>
            </div>
            <div style="margin-bottom:0.75rem;">${renderRichMath(soal.pertanyaan)}</div>
            <div class="feedback-box ${benar ? 'correct' : 'incorrect'}">
              <strong>Kunci Jawaban Resmi:</strong> ${escapeHtml(formatKunciLabel(soal))}
              <div class="pembahasan-body">
                <strong>Pembahasan:</strong><br />
                ${renderRichMath(soal.pembahasan)}
              </div>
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
      <div class="container">
        <div class="mode-Banner">
          <div>
            <h1 style="margin:0;font-size:1.45rem;">Simulasi Ujian CBT TKA Matematika SMP</h1>
            <p class="section-sub">Rasakan pengalaman mengerjakan soal dengan penunjuk waktu dan ragam bentuk soal resmi Pusmendik.</p>
          </div>
          <div style="display:flex;gap:0.5rem;">
            <button type="button" class="btn btn-secondary btn-sm" data-action="switch-quiz-mode" data-mode="latihan">
              Mode Latihan Terbimbing
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-action="switch-quiz-mode" data-mode="cbt">
              Mode Simulasi CBT
            </button>
          </div>
        </div>

        <div class="card" style="max-width:720px;margin-inline:auto;padding:2rem;">
          <span class="badge badge-blue" style="margin-bottom:0.6rem;">${escapeHtml(PAKET_SOAL_TAHAP_1.judul)}</span>
          <h2 style="margin:0 0 0.6rem;">Siap Memulai Simulasi Ujian?</h2>
          <p style="margin-bottom:1.1rem;">${escapeHtml(PAKET_SOAL_TAHAP_1.deskripsi)}</p>
          <ul style="color:var(--text-muted);font-size:0.93rem;margin-bottom:1.5rem;padding-left:1.25rem;">
            <li><strong>Jumlah Soal:</strong> ${DAFTAR_SOAL.length} butir soal (PG, PGK MCMA, PGK Kategori Benar/Salah, &amp; Soal Grup).</li>
            <li><strong>Alokasi Waktu:</strong> ${PAKET_SOAL_TAHAP_1.durasiMenit} menit hitung mundur otomatis.</li>
            <li><strong>Aturan Penilaian:</strong> Pada soal MCMA dan Kategori, seluruh pilihan/baris pernyataan harus tepat agar bernilai benar penuh.</li>
            <li>Pembahasan lengkap dan analisis penguasaan per elemen ditampilkan setelah ujian dikumpulkan.</li>
          </ul>
          <button type="button" class="btn btn-primary" data-action="start-cbt">
            🚀 Mulai Simulasi CBT Sekarang (${PAKET_SOAL_TAHAP_1.durasiMenit} Menit)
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

  const bentukBadge =
    soal.bentuk === 'pg'
      ? 'Pilihan Ganda (PG)'
      : soal.bentuk === 'mcma'
        ? 'PGK — Pilih Lebih dari Satu (MCMA)'
        : 'PGK — Kategori Benar / Salah';

  const elemenChips = [
    { id: 'semua', label: `Semua (${DAFTAR_SOAL.length})` },
    { id: 'bilangan', label: '🔢 Bilangan' },
    { id: 'aljabar', label: '📐 Aljabar' },
    { id: 'geometri', label: '📏 Geometri' },
    { id: 'data-peluang', label: '📊 Data & Peluang' },
  ];

  return `
    <div class="container">
      <div class="mode-Banner">
        <div>
          <h1 style="margin:0;font-size:1.4rem;">
            ${state.quizMode === 'cbt' ? '⏱ Mode Simulasi Ujian CBT Aktif' : '✍️ Mode Latihan Soal Terbimbing'}
          </h1>
          <p class="section-sub">
            ${
              state.quizMode === 'cbt'
                ? 'Jawab seluruh soal sebelum waktu habis, lalu klik Kumpulkan Ujian untuk melihat rapor evaluasi.'
                : 'Kerjakan soal secara santai dan klik "Periksa Jawaban" kapan saja untuk membaca pembahasan.'
            }
          </p>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <button
            type="button"
            class="btn ${state.quizMode === 'latihan' ? 'btn-primary' : 'btn-secondary'} btn-sm"
            data-action="switch-quiz-mode"
            data-mode="latihan"
          >
            Mode Latihan
          </button>
          <button
            type="button"
            class="btn ${state.quizMode === 'cbt' ? 'btn-primary' : 'btn-secondary'} btn-sm"
            data-action="switch-quiz-mode"
            data-mode="cbt"
          >
            Mode Simulasi CBT
          </button>
        </div>
      </div>

      ${
        state.quizMode === 'latihan'
          ? `
        <div class="filter-bar">
          ${elemenChips
            .map(
              (c) => `
            <button
              type="button"
              class="chip-btn ${state.latihanFilter === c.id ? 'active' : ''}"
              data-action="filter-latihan"
              data-filter="${c.id}"
            >
              ${escapeHtml(c.label)}
            </button>
          `
            )
            .join('')}
        </div>
      `
          : ''
      }

      <div class="cbt-layout">
        <section class="cbt-question-card">
          <div class="q-meta-bar">
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;align-items:center;">
              <strong style="font-size:1.05rem;">Butir Soal ${state.currentIndex + 1} / ${questions.length}</strong>
              <span class="badge badge-blue">${escapeHtml(bentukBadge)}</span>
            </div>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <span class="badge badge-slate">${escapeHtml(soal.elemen)}</span>
              <span class="badge badge-amber">${soal.level}: ${escapeHtml(soal.levelNama)} (${escapeHtml(soal.prosesBerpikir)})</span>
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

          ${renderQuestionInput(soal)}

          ${
            isChecked
              ? (() => {
                  const tepat = isAnswerCorrect(soal, state.answers[soal.id]);
                  return `
                    <div class="feedback-box ${tepat ? 'correct' : 'incorrect'}">
                      <strong>${tepat ? '🎉 Luar biasa! Jawabanmu tepat.' : '💡 Belum tepat — yuk pelajari pembahasannya:'}</strong>
                      <div style="margin-top:0.3rem;font-size:0.88rem;">
                        <strong>Kunci Jawaban:</strong> ${escapeHtml(formatKunciLabel(soal))}
                      </div>
                      <div class="pembahasan-body">
                        ${renderRichMath(soal.pembahasan)}
                      </div>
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
              ${state.currentIndex === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}
            >
              ← Sebelumnya
            </button>

            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button
                type="button"
                class="btn btn-amber btn-sm ${isFlagged ? 'flagged' : ''}"
                data-action="toggle-flag"
                data-soal="${soal.id}"
              >
                ⚑ Ragu-ragu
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
                  ✓ Periksa &amp; Pembahasan
                </button>
              `
                  : ''
              }
            </div>

            ${
              state.currentIndex < questions.length - 1
                ? `<button type="button" class="btn btn-primary btn-sm" data-action="next-q">Selanjutnya →</button>`
                : state.quizMode === 'cbt'
                  ? `<button type="button" class="btn btn-emerald btn-sm" data-action="finish-cbt">Kumpulkan Ujian ✓</button>`
                  : `<button type="button" class="btn btn-secondary btn-sm" data-action="jump-q" data-index="0">Ke Nomor 1 ↺</button>`
            }
          </div>
        </section>

        <aside class="cbt-sidepanel" aria-label="Navigasi Nomor Soal">
          ${
            state.quizMode === 'cbt'
              ? `
            <div id="cbt-timer-box" class="timer-box ${state.cbtSecondsLeft <= 300 ? 'warning' : ''}">
              <span style="font-size:0.8rem;opacity:0.85;">Sisa Waktu</span>
              <strong id="cbt-timer-display" style="font-size:1.2rem;">${formatClock(state.cbtSecondsLeft)}</strong>
            </div>
          `
              : ''
          }

          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:0.92rem;">Daftar Nomor Soal</strong>
            <span style="font-size:0.8rem;color:var(--text-soft);">${answeredCount}/${questions.length} terjawab</span>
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
                  <button type="button" class="${cls}" data-action="jump-q" data-index="${idx}">
                    ${idx + 1}
                  </button>
                `;
              })
              .join('')}
          </div>

          <div style="font-size:0.78rem;color:var(--text-soft);display:grid;gap:0.25rem;margin-bottom:0.9rem;">
            <div>🟢 Hijau: Sudah dijawab</div>
            <div>🟡 Kuning: Ditandai ragu-ragu</div>
            <div>⚪ Putih: Belum dijawab</div>
          </div>

          ${
            state.quizMode === 'cbt'
              ? `
            <button type="button" class="btn btn-emerald" style="width:100%;" data-action="finish-cbt">
              Kumpulkan Ujian CBT
            </button>
          `
              : `
            <button type="button" class="btn btn-secondary btn-sm" style="width:100%;" data-action="reset-latihan">
              Reset Jawaban Latihan
            </button>
          `
          }
        </aside>
      </div>
    </div>
  `;
}

// Render utama & sinkronisasi navbar
function render() {
  const root = document.getElementById('app-root');
  if (!root) return;

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.nav === state.view);
  });

  if (state.view === 'beranda') {
    root.innerHTML = renderBeranda();
  } else if (state.view === 'kerangka') {
    root.innerHTML = renderKerangka();
  } else if (state.view === 'materi') {
    root.innerHTML = renderMateri();
  } else if (state.view === 'latihan') {
    root.innerHTML = renderLatihan();
  }
}

function setView(newView) {
  if (state.view === 'latihan' && newView !== 'latihan' && state.cbtTimerId) {
    // Biarkan timer tetap jalan di latar belakang jika sedang ujian CBT
  }
  state.view = newView;
  window.location.hash = newView;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Event Delegation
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

  if (action === 'go-view') {
    setView(actionEl.dataset.view);
  } else if (action === 'jump-materi-elemen') {
    const elemen = actionEl.dataset.elemen;
    state.materiFilter = elemen;
    const first = DAFTAR_MATERI.find((m) => m.elemenId === elemen);
    if (first) state.activeTopicId = first.id;
    state.showContohLangkah = false;
    setView('materi');
  } else if (action === 'jump-soal-elemen') {
    stopCbtTimer();
    state.quizMode = 'latihan';
    state.latihanFilter = actionEl.dataset.elemen;
    state.currentIndex = 0;
    setView('latihan');
  } else if (action === 'filter-materi') {
    state.materiFilter = actionEl.dataset.filter;
    state.showContohLangkah = false;
    render();
  } else if (action === 'select-topic') {
    state.activeTopicId = actionEl.dataset.topic;
    state.showContohLangkah = false;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (action === 'toggle-contoh') {
    state.showContohLangkah = !state.showContohLangkah;
    render();
  } else if (action === 'toggle-topic-done') {
    const id = actionEl.dataset.topic;
    const idx = state.progress.completedTopics.indexOf(id);
    if (idx >= 0) {
      state.progress.completedTopics.splice(idx, 1);
    } else {
      state.progress.completedTopics.push(id);
    }
    saveProgress();
    render();
  } else if (action === 'switch-quiz-mode') {
    const mode = actionEl.dataset.mode;
    if (mode === 'latihan') {
      stopCbtTimer();
      state.quizMode = 'latihan';
      state.cbtStarted = false;
      state.cbtFinished = false;
      state.currentIndex = 0;
    } else {
      stopCbtTimer();
      state.quizMode = 'cbt';
      state.cbtStarted = false;
      state.cbtFinished = false;
    }
    render();
  } else if (action === 'start-cbt') {
    startCbtSession();
  } else if (action === 'finish-cbt') {
    finishCbtSession();
  } else if (action === 'filter-latihan') {
    state.latihanFilter = actionEl.dataset.filter;
    state.currentIndex = 0;
    render();
  } else if (action === 'prev-q') {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      render();
    }
  } else if (action === 'next-q') {
    const questions = getFilteredQuestions();
    if (state.currentIndex < questions.length - 1) {
      state.currentIndex += 1;
      render();
    }
  } else if (action === 'jump-q') {
    state.currentIndex = Number(actionEl.dataset.index) || 0;
    render();
  } else if (action === 'toggle-flag') {
    const id = actionEl.dataset.soal;
    state.flaggedMap[id] = !state.flaggedMap[id];
    render();
  } else if (action === 'check-latihan') {
    const id = actionEl.dataset.soal;
    state.checkedMap[id] = true;
    const soal = DAFTAR_SOAL.find((s) => s.id === id);
    if (soal && isAnswerCorrect(soal, state.answers[id])) {
      if (!state.progress.practicedIds.includes(id)) {
        state.progress.practicedIds.push(id);
        saveProgress();
      }
    }
    render();
  } else if (action === 'reset-latihan') {
    state.answers = {};
    state.checkedMap = {};
    state.flaggedMap = {};
    state.currentIndex = 0;
    render();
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

// Inisialisasi saat DOM & skrip defer (KaTeX) siap
function initApp() {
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
