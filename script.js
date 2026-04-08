/* ============================================================
   MANUSCRITOS DE ENOQUE — Área de Membros
   script.js
   ============================================================ */

const ACCESS_PASSWORD = 'ENOQUE2025';
const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Converte ID do Google Drive para link de stream direto
function gd(id) { return `https://drive.google.com/uc?export=open&id=${id}`; }

// ============================================================
// IDs DOS FICHEIROS DO GOOGLE DRIVE
// A=hoggyart-333-hz-angel-frequencies
// B=hoggyart-theta-4-to-8-hz-brainwave
// C=nastelbom-meditation
// D=nonenothingnowhere-174-hz-pain-release
// E=nonenothingnowhere-396-hz-root-chakra
// F=nonenothingnowhere-417-hz-sacral-chakra
// G=nonenothingnowhere-528-hz-solar-plexus
// H=nonenothingnowhere-639-hz-heart-chakra
// I=nonenothingnowhere-963hz-crown-chakra
// J=siarhei_korbut-396-hz-awakening
// K=siarhei_korbut-432-hz-meditation-short
// L=siarhei_korbut-963-hz-meditation-music-8d
// M=siarhei_korbut-deep-space-174-hz
// N=siarhei_korbut-meditate-with-me-741-hz
// O=siarhei_korbut-meditation-852-hz-426-hz
// P=siarhei_korbut-meditation-binaural-5-hz
// Q=siarhei_korbut-meditative-rhythm-285-hz
// R=siarhei_korbut-relaxing-angels-528-hz-loop (1)
// S=siarhei_korbut-relaxing-angels-528-hz-loop (2)
// T=siarhei_korbut-the-flute-song-417-hz-8d
// U=siarhei_korbut-zen-harmonies-639-hz (1)
// V=siarhei_korbut-zen-harmonies-639-hz (2)
// W=the_mountain-love
// ============================================================
const ID = {
  A: '1aX0hgrQwekPaVbY_xemIsFzpwZRi3gon',
  B: '1969gyGtjyiEL0NuZ3_T9aJMI0uaWPlFp',
  C: '1ao5tnnQJpW01rAlX5jSpRpAwB26HYBFy',
  D: '1xXpppkoP5IlhSZ7Tp4vdlMsCJBRwaS8g',
  E: '1XJ-0_7wz-NIXtFmnut9pc692O2ie0TlK',
  F: '194HZcQpUuofKDY-gFN4VLohq54qU9r-H',
  G: '1hzVhdss6pi47BLv2JxPcYZ7A7YGtsCqQ',
  H: '18RurQeT2gfCz1KuR48FnK4iN4RypvSL8',
  I: '12YHs-0QX7eO7_zzQkRiaLqvJ8HIYfLM3',
  J: '1W7IHshCCvxn7r7BhczgzrKFJTnumCcTm',
  K: '1Sl6klVKVI7Q3cZ18YTe6bu2tmWse112f',
  L: '17cLu0CLZ59T9k2SvYXHVB415wf5EV-4l',
  M: '1BgtT76ywVi3YgTS2GsIPcf4DcQkQHS7f',
  N: '1YYLyazN6sTqN14dkl_Qmq8lT4h8hJKJO',
  O: '1ihIQYAS3FnAZ32J5XK0Jcu_9cRmhwMU6',
  P: '1ad5PtJ5RSO2J-uHI6a2huvNyrlKj4olY',
  Q: '1QH479WqDR3Rjx6YD0fIwY9UDQhNHRKDh',
  R: '1ZcW0CFJgC3iil7TLLFI8beZ8wZSF0UdV',
  S: '1dzL8JJMetqt4msrDhXBfeGAiSVppI1hf',
  T: '1UnM60pEBq0RxkbUY5Iwii5CZFlp97bYt',
  U: '1JIIe7TJydfl5ki1OtiOynrPEIjSUaQUy',
  V: '1SJuj6BAjFtkN03h42pXgkAT038LkYoGR',
  W: '1UqaIEJooUCitG922oISaZLT_Z4bcm53Y'
};

// ============================================================
// DADOS DOS MÓDULOS (7 dias)
// ============================================================
const MODULES = [
  {
    day: 0,
    title: 'Frequências de Restauração',
    icon: '🌿',
    audios: [
      { id:'mod1_528',  hz:'528 Hz',   name:'Frequência da Transformação', dur:'3:00', src:gd(ID.G), desc:'Conhecida como a frequência de restauração. Induz estados de relaxamento profundo. Ideal para momentos de tensão acumulada.', rec:'Duração recomendada: 3 minutos. Use auscultadores.' },
      { id:'mod1_528b', hz:'528 Hz',   name:'Anjos Relaxantes',            dur:'3:00', src:gd(ID.R), desc:'Variação da frequência de 528 Hz com harmonias suaves. Para sessões de abertura e receptividade.', rec:'Ideal para início de prática meditativa.' },
      { id:'mod1_285',  hz:'285 Hz',   name:'Ritmo Meditativo',            dur:'3:00', src:gd(ID.Q), desc:'Frequência associada à recuperação e renovação celular. Utilizada em práticas de relaxamento profundo.', rec:'Ouça num ambiente calmo, deitado ou sentado.' },
      { id:'mod1_174',  hz:'174 Hz',   name:'Alívio Profundo',             dur:'3:00', src:gd(ID.D), desc:'A frequência mais grave — cria sensação de estabilidade e liberta tensão física acumulada.', rec:'Ideal antes de dormir. Combine com respiração lenta.' },
      { id:'mod1_174b', hz:'174 Hz',   name:'Espaço Profundo',             dur:'3:00', src:gd(ID.M), desc:'Versão expandida da frequência base. Cria um campo sonoro envolvente de ancoragem profunda.', rec:'Ouça com olhos fechados, sem distrações.' },
      { id:'mod1_396',  hz:'396 Hz',   name:'Chacra Raiz',                 dur:'3:00', src:gd(ID.E), desc:'Associada à dissolução de bloqueios emocionais e à redução de padrões de ansiedade e medo.', rec:'Ouça em momentos de tensão acumulada. 3 a 5 minutos.' }
    ]
  },
  {
    day: 1,
    title: 'Frequências de Clareza',
    icon: '✨',
    audios: [
      { id:'mod2_963',  hz:'963 Hz',   name:'Coroa — Despertar',           dur:'3:00', src:gd(ID.I), desc:'A frequência mais elevada da escala de solfejo. Associada à consciência expandida e clareza mental profunda.', rec:'Ouça num ambiente silencioso, 3 a 5 minutos de olhos fechados.' },
      { id:'mod2_963b', hz:'963 Hz',   name:'Meditação 8D',                dur:'3:00', src:gd(ID.L), desc:'Versão com processamento 8D — cria a sensação de som a mover-se em torno do ouvinte. Experiência imersiva.', rec:'Obrigatório usar auscultadores para experiência completa.' },
      { id:'mod2_852',  hz:'852 Hz',   name:'Intuição Profunda',           dur:'3:00', src:gd(ID.O), desc:'Ligada ao fortalecimento da intuição e da percepção interior. Ativa o terceiro olho.', rec:'Combine com silêncio e ausência de estímulos visuais.' },
      { id:'mod2_741',  hz:'741 Hz',   name:'Expressão e Foco',            dur:'3:00', src:gd(ID.N), desc:'Associada à clareza de expressão e ao aumento do foco mental. Limpa o nevoeiro mental.', rec:'Ideal para ouvir no início do dia de trabalho.' },
      { id:'mod2_binal',hz:'Binaural', name:'Binaural 5 Hz',               dur:'3:00', src:gd(ID.P), desc:'Ondas binaurais de 5 Hz — frequência Theta. Induz estados de criatividade profunda e insight.', rec:'Obrigatório usar auscultadores. Olhos fechados.' },
      { id:'mod2_med',  hz:'Meditação',name:'Meditação Profunda',          dur:'3:00', src:gd(ID.C), desc:'Sequência meditativa para indução de estado contemplativo. Ideal para práticas de presença plena.', rec:'Ouça sentado, costas direitas, olhos fechados.' }
    ]
  },
  {
    day: 2,
    title: 'Frequências de Conexão',
    icon: '💛',
    audios: [
      { id:'mod3_639',  hz:'639 Hz',   name:'Chacra do Coração',           dur:'3:00', src:gd(ID.H), desc:'Frequência ligada ao equilíbrio emocional nas relações. Promove comunicação empática e abertura afetiva.', rec:'Ouça em momentos de reflexão sobre relações pessoais.' },
      { id:'mod3_639b', hz:'639 Hz',   name:'Harmonias Zen',               dur:'3:00', src:gd(ID.U), desc:'Variação da frequência de coração com harmonias zen. Para estados de equanimidade e paz interior.', rec:'Ideal após situações de conflito ou tensão emocional.' },
      { id:'mod3_417',  hz:'417 Hz',   name:'Chacra Sacral',               dur:'3:00', src:gd(ID.F), desc:'Associada à transmutação de padrões antigos. Facilita a dissolução de bloqueios criativos e emocionais.', rec:'Ideal em períodos de transição de vida.' },
      { id:'mod3_417b', hz:'417 Hz',   name:'Flauta 8D da Natureza',       dur:'3:00', src:gd(ID.T), desc:'Flauta com processamento 8D a 417 Hz, com sons de natureza. Uma das experiências mais envolventes da coleção.', rec:'Auscultadores obrigatórios. Deixe-se transportar.' },
      { id:'mod3_432',  hz:'432 Hz',   name:'Harmonia Natural',            dur:'3:00', src:gd(ID.K), desc:'Considerada a afinação natural do universo. Promove equilíbrio, serenidade e sensação de unidade.', rec:'Ideal para meditação ou como fundo durante o trabalho.' },
      { id:'mod3_love', hz:'Amor',     name:'A Montanha — Amor',           dur:'3:00', src:gd(ID.W), desc:'Composição dedicada à frequência do amor incondicional. Inspira abertura do centro emocional.', rec:'Ouça em silêncio, sem expectativas. Mão sobre o coração.' }
    ]
  },
  {
    day: 3,
    title: 'Protocolos Guiados',
    icon: '🌙',
    audios: [
      { id:'protocolo_528',hz:'528 Hz',name:'Protocolo de Recalibração',   dur:'3:00', src:gd(ID.G), desc:'O protocolo central da plataforma. Combina 528 Hz para recalibração profunda do sistema nervoso.', rec:'Ouça antes de dormir, com auscultadores, diariamente.' },
      { id:'proto_manha',  hz:'Manhã', name:'Activação Matinal',           dur:'3:00', src:gd(ID.L), desc:'Sessão para o início do dia. Combina frequências de clareza com activação suave da consciência.', rec:'Ouça nos primeiros 10 minutos após acordar.' },
      { id:'proto_noite',  hz:'Noite', name:'Sono Profundo',               dur:'3:00', src:gd(ID.M), desc:'Sessão nocturna com frequências graves. Concebida para facilitar o adormecimento e sono restaurador.', rec:'Ouça deitado, no escuro, com auscultadores.' },
      { id:'proto_tarde',  hz:'Tarde', name:'Pausa Restauradora',          dur:'3:00', src:gd(ID.Q), desc:'Protocolo para o meio do dia. Reduz acumulação de stress e restaura clareza mental em minutos.', rec:'Ideal após o almoço ou em pausas de trabalho.' },
      { id:'proto_calma',  hz:'Calma', name:'Protocolo de Acalmia',        dur:'3:00', src:gd(ID.P), desc:'Sequência binaural para momentos de tensão aguda. Induz rapidamente estado parassimpático de calma.', rec:'Ouça em momentos de stress elevado. Respire fundo.' },
      { id:'proto_inicio', hz:'Início',name:'Sessão de Boas-Vindas',       dur:'3:00', src:gd(ID.C), desc:'Sessão introdutória para a primeira experiência com a plataforma. Apresenta as principais frequências.', rec:'Ouça na primeira utilização. Ideal para iniciantes.' }
    ]
  },
  {
    day: 4,
    title: 'Frequências de Libertação',
    icon: '🔥',
    audios: [
      { id:'lib_396',   hz:'396 Hz',   name:'Despertar — Libertação',      dur:'3:00', src:gd(ID.J), desc:'Versão intensificada de 396 Hz focada no despertar e na libertação de crenças limitantes antigas.', rec:'Ouça em estado de abertura e intenção de mudança.' },
      { id:'lib_417',   hz:'417 Hz',   name:'Transmutação Profunda',       dur:'3:00', src:gd(ID.F), desc:'A frequência da transmutação — dissolve padrões de energia estagnada e abre espaço para o novo.', rec:'Combine com intenção consciente de libertar o passado.' },
      { id:'lib_flauta',hz:'417 Hz',   name:'Flauta da Libertação',        dur:'3:00', src:gd(ID.T), desc:'Flauta a 417 Hz com sons da natureza em 8D. Uma das formas mais suaves de trabalhar a libertação emocional.', rec:'Auscultadores obrigatórios. Ambiente privado.' },
      { id:'lib_174',   hz:'174 Hz',   name:'Alívio da Dor',               dur:'3:00', src:gd(ID.D), desc:'174 Hz é frequentemente associada ao alívio de tensão física e emocional profunda. Âncora de segurança.', rec:'Ideal após situações emocionalmente intensas.' },
      { id:'lib_285',   hz:'285 Hz',   name:'Renovação Celular',           dur:'3:00', src:gd(ID.Q), desc:'285 Hz trabalha a renovação a nível energético. Após a libertação, a renovação é o próximo passo natural.', rec:'Ouça depois de uma sessão emocional intensa.' },
      { id:'lib_396b',  hz:'396 Hz',   name:'Raiz e Fundação',             dur:'3:00', src:gd(ID.E), desc:'Retorno à frequência raiz — depois da libertação, é essencial criar nova fundação estável.', rec:'Sessão de encerramento do dia de libertação.' }
    ]
  },
  {
    day: 5,
    title: 'Frequências de Expansão',
    icon: '🌌',
    audios: [
      { id:'exp_333',   hz:'333 Hz',   name:'Frequências Angelicais',      dur:'3:00', src:gd(ID.A), desc:'333 Hz — frequência angelical associada à proteção e orientação espiritual. Rara nesta coleção.', rec:'Ouça num estado de receptividade e gratidão.' },
      { id:'exp_theta', hz:'Theta',    name:'Ondas Theta 4-8 Hz',          dur:'3:00', src:gd(ID.B), desc:'Ondas cerebrais Theta (4-8 Hz) — o estado onde ocorrem criatividade profunda, sonhos lúcidos e acesso ao inconsciente.', rec:'Auscultadores obrigatórios. Ideal antes de dormir.' },
      { id:'exp_963',   hz:'963 Hz',   name:'Consciência Cósmica',         dur:'3:00', src:gd(ID.I), desc:'963 Hz — a frequência mais elevada para estados de consciência expandida e conexão com o todo.', rec:'Sessão contemplativa. Silêncio total recomendado.' },
      { id:'exp_963b',  hz:'963 Hz',   name:'Coroa 8D',                    dur:'3:00', src:gd(ID.L), desc:'963 Hz em formato 8D — a experiência mais imersiva de expansão de consciência desta coleção.', rec:'Auscultadores obrigatórios. Olhos fechados. 3 minutos mínimos.' },
      { id:'exp_852',   hz:'852 Hz',   name:'Visão Interior',              dur:'3:00', src:gd(ID.O), desc:'852 Hz ativa a percepção intuitiva e a visão interior. Ideal para estados de contemplação profunda.', rec:'Combine com visualização criativa ou journaling.' },
      { id:'exp_amor',  hz:'Amor',     name:'Amor Universal',              dur:'3:00', src:gd(ID.W), desc:'Composição de encerramento da expansão — o amor como frequência fundamental de todo o ser.', rec:'Mão sobre o coração. Intenção de amor incondicional.' }
    ]
  },
  {
    day: 6,
    title: 'Protocolo de Integração Final',
    icon: '👁️',
    audios: [
      { id:'int_med',   hz:'Meditação',name:'Meditação de Encerramento',   dur:'3:00', src:gd(ID.C), desc:'Sessão meditativa de encerramento do programa de 7 dias. Integra todas as experiências numa só prática.', rec:'Ouça com intenção de gratidão pelo percurso realizado.' },
      { id:'int_432',   hz:'432 Hz',   name:'Harmonia Final',              dur:'3:00', src:gd(ID.K), desc:'432 Hz como frequência de integração — a harmonia natural que une todas as experiências da semana.', rec:'Respire fundo. Este é o vosso estado natural de ser.' },
      { id:'int_639',   hz:'639 Hz',   name:'Paz Interior',                dur:'3:00', src:gd(ID.V), desc:'639 Hz de encerramento — o coração integrado, em paz consigo mesmo e com os outros.', rec:'Ouça com suavidade. Sem pressa. Apenas ser.' },
      { id:'int_528',   hz:'528 Hz',   name:'Regresso ao Centro',          dur:'3:00', src:gd(ID.S), desc:'528 Hz de regresso — após 7 dias de transformação, voltamos ao centro com uma versão mais elevada de nós.', rec:'Última sessão formal. Celebre o percurso realizado.' },
      { id:'int_852',   hz:'852 Hz',   name:'Intuição Integrada',          dur:'3:00', src:gd(ID.O), desc:'852 Hz final — a intuição que foi ativada ao longo da semana agora está integrada no quotidiano.', rec:'Intenção: levar esta clareza para a vida diária.' },
      { id:'int_theta', hz:'Theta',    name:'Fechamento Profundo',         dur:'3:00', src:gd(ID.B), desc:'Ondas Theta para fechamento profundo. O estado ideal para integrar a nível do inconsciente tudo o que foi vivido.', rec:'Sessão final. Auscultadores. Deixe adormecer se necessário.' }
    ]
  }
];

// ============================================================
// ESTADO GLOBAL
// ============================================================
let currentAudioId = null;
let isPlaying = false;
let sessionSeconds = 0;
let sessionTimer = null;
let countdownInterval = null;
let listenCount = parseInt(localStorage.getItem('enoque_listen_count') || '0');
const listened = JSON.parse(localStorage.getItem('enoque_listened') || '{}');
const player = document.getElementById('audioPlayer');

const AUDIO_DATA = {};
MODULES.forEach(m => m.audios.forEach(a => AUDIO_DATA[a.id] = a));

// ============================================================
// SISTEMA DE DESBLOQUEIO — STORAGE PERSISTENTE
// ============================================================
let startTime = null;

async function getOrSetStartTime() {
  try {
    const result = await window.storage.get('enoque_start_time');
    if (result && result.value) startTime = parseInt(result.value);
  } catch(e) {}
  if (!startTime) {
    startTime = Date.now();
    try { await window.storage.set('enoque_start_time', String(startTime)); } catch(e) {}
  }
}

function getUnlockedCount() {
  if (!startTime) return 1;
  return Math.min(Math.floor((Date.now() - startTime) / MS_PER_DAY) + 1, MODULES.length);
}

function isModuleUnlocked(idx) { return idx < getUnlockedCount(); }

function getMsUntilUnlock(idx) {
  if (!startTime) return null;
  return Math.max(0, startTime + (idx * MS_PER_DAY) - Date.now());
}

function formatCountdown(ms) {
  if (ms <= 0) return '00h 00m 00s';
  const s = Math.floor(ms / 1000);
  return `${String(Math.floor(s / 3600)).padStart(2, '0')}h ${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}m ${String(s % 60).padStart(2, '0')}s`;
}

// ============================================================
// LOGIN
// ============================================================
document.getElementById('passField').addEventListener('keydown', e => {
  if (e.key === 'Enter') tryLogin();
});

function tryLogin() {
  const val = document.getElementById('passField').value.trim();
  if (val === ACCESS_PASSWORD) {
    document.getElementById('loginScreen').classList.add('hidden');
    setTimeout(() => {
      document.getElementById('loginScreen').style.display = 'none';
      showWelcome();
    }, 600);
  } else {
    document.getElementById('loginError').textContent = 'Senha incorrecta. Verifique o e-mail de confirmação.';
  }
}

function showWelcome() {
  const ws = document.getElementById('welcomeScreen');
  ws.classList.add('show');
  setTimeout(() => ws.style.opacity = '1', 50);
  setTimeout(() => {
    ws.classList.add('fade-out');
    setTimeout(async () => {
      ws.style.display = 'none';
      await getOrSetStartTime();
      document.getElementById('app').style.display = 'block';
      initApp();
    }, 800);
  }, 3500);
}

// ============================================================
// RENDER DOS MÓDULOS
// ============================================================
function buildModuleHTML(mod, idx, unlocked) {
  const dayLabel = idx === 0 ? 'Disponível desde o início' : `Dia ${idx + 1}`;
  const header = `
    <div class="module-header">
      <h2 class="module-title">${mod.icon} ${mod.title}</h2>
      <div style="display:flex;align-items:center;gap:0.6rem">
        <span class="module-count">${mod.audios.length} áudios</span>
        <span class="module-day-badge ${unlocked ? 'unlocked' : 'locked'}">${unlocked ? '✓' : '🔒'} ${dayLabel}</span>
      </div>
    </div>`;

  if (unlocked) {
    const cards = mod.audios.map(a => `
      <div class="audio-card ${listened[a.id] ? 'listened' : ''}" onclick="selectAudio('${a.id}')" data-id="${a.id}">
        <span class="card-hz">${a.hz}</span>
        <p class="card-name">${a.name}</p>
        <span class="card-dur">${a.dur}</span>
        <div class="card-play"><div class="card-play-tri"></div></div>
        <span class="card-status">✓ ouvido</span>
      </div>`).join('');
    return header + `<div class="audio-grid">${cards}</div>`;
  }

  return header + `
    <div class="module-locked-banner">
      <div class="mlb-left">
        <span class="mlb-icon">🔒</span>
        <div class="mlb-text">
          <strong>Módulo bloqueado</strong>
          Disponível no ${dayLabel.toLowerCase()} do programa
        </div>
      </div>
      <div class="mlb-countdown" id="countdown-${idx}">
        ${formatCountdown(getMsUntilUnlock(idx))}
        <span>até desbloquear</span>
      </div>
    </div>`;
}

function initApp() {
  const container = document.getElementById('modulesContainer');
  MODULES.forEach((mod, idx) => {
    const unlocked = isModuleUnlocked(idx);
    const section = document.createElement('section');
    section.className = 'module' + (unlocked ? '' : ' locked-module');
    section.id = `module-${idx}`;
    section.innerHTML = buildModuleHTML(mod, idx, unlocked);
    container.appendChild(section);
  });

  startCountdowns();

  const sel = document.getElementById('daySelect');
  const savedDay = parseInt(localStorage.getItem('enoque_day') || '1');
  for (let i = 1; i <= 7; i++) {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = i;
    if (i === savedDay) opt.selected = true;
    sel.appendChild(opt);
  }
  sel.addEventListener('change', () => localStorage.setItem('enoque_day', sel.value));

  player.addEventListener('timeupdate', updateProgress);
  player.addEventListener('ended', onAudioEnd);
}

// ============================================================
// COUNTDOWNS EM TEMPO REAL
// ============================================================
function startCountdowns() {
  if (countdownInterval) clearInterval(countdownInterval);
  countdownInterval = setInterval(() => {
    MODULES.forEach((mod, idx) => {
      if (isModuleUnlocked(idx)) return;
      const el = document.getElementById(`countdown-${idx}`);
      if (!el) return;
      const ms = getMsUntilUnlock(idx);
      el.innerHTML = `${formatCountdown(ms)}<span>até desbloquear</span>`;
      if (ms <= 0) { reloadModule(idx, mod); showUnlockToast(mod.title); }
    });
  }, 1000);
}

function reloadModule(idx, mod) {
  const section = document.getElementById(`module-${idx}`);
  if (!section) return;
  section.classList.remove('locked-module');
  section.innerHTML = buildModuleHTML(mod, idx, true);
}

function showUnlockToast(title) {
  const toast = document.getElementById('unlockToast');
  document.getElementById('unlockToastSub').textContent = title + ' disponível agora';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4500);
}

// ============================================================
// PLAYER
// ============================================================
function selectAudio(id) {
  const data = AUDIO_DATA[id];
  if (!data) return;
  document.getElementById('detailTitle').textContent = data.hz + ' — ' + data.name;
  document.getElementById('detailDesc').textContent = data.desc;
  document.getElementById('detailRec').textContent = '💡 ' + data.rec;
  document.getElementById('audioDetail').classList.add('show');
  document.getElementById('audioDetail').scrollIntoView({ behavior: 'smooth', block: 'center' });
  playAudio(id);
}

function playAudio(id) {
  const data = AUDIO_DATA[id];
  if (!data) return;
  currentAudioId = id;
  document.querySelectorAll('.audio-card').forEach(c => c.classList.remove('playing'));
  const card = document.querySelector(`[data-id="${id}"]`);
  if (card) card.classList.add('playing');
  document.getElementById('playerName').textContent = data.name;
  document.getElementById('playerHz').textContent = data.hz;
  document.getElementById('playerBar').classList.add('show', 'playing');
  document.getElementById('playPauseBtn').textContent = '⏸';
  player.src = data.src;
  player.play().catch(() => {});
  isPlaying = true;
  startSessionTimer();
  document.title = '▶ ' + data.hz + ' — Manuscritos de Enoque';
  document.getElementById('navTimer').classList.add('show');
  if (!listened[id]) {
    listened[id] = true;
    localStorage.setItem('enoque_listened', JSON.stringify(listened));
    listenCount++;
    localStorage.setItem('enoque_listen_count', listenCount);
    if (card) card.classList.add('listened');
    if (listenCount === 3) setTimeout(() => document.getElementById('upsellNotif').classList.add('show'), 2000);
  }
}

function togglePlayPause() {
  if (isPlaying) {
    player.pause();
    isPlaying = false;
    document.getElementById('playPauseBtn').textContent = '▶';
    document.getElementById('playerBar').classList.remove('playing');
    document.title = 'Manuscritos de Enoque — Área de Membros';
    stopSessionTimer();
  } else {
    player.play().catch(() => {});
    isPlaying = true;
    document.getElementById('playPauseBtn').textContent = '⏸';
    document.getElementById('playerBar').classList.add('playing');
    if (currentAudioId) document.title = '▶ ' + AUDIO_DATA[currentAudioId].hz + ' — Manuscritos de Enoque';
    startSessionTimer();
  }
}

function onAudioEnd() {
  isPlaying = false;
  document.getElementById('playPauseBtn').textContent = '▶';
  document.getElementById('playerBar').classList.remove('playing');
  document.title = 'Manuscritos de Enoque — Área de Membros';
  stopSessionTimer();
  document.querySelectorAll('.audio-card').forEach(c => c.classList.remove('playing'));
}

function updateProgress() {
  if (!player.duration) return;
  const pct = (player.currentTime / player.duration) * 100;
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('playerTime').textContent = fmtTime(player.currentTime) + ' / ' + fmtTime(player.duration);
}

function seekAudio(e) {
  const bar = document.getElementById('progressBar');
  const rect = bar.getBoundingClientRect();
  if (player.duration) player.currentTime = ((e.clientX - rect.left) / rect.width) * player.duration;
}

function closeDetail() { document.getElementById('audioDetail').classList.remove('show'); }

function startSessionTimer() {
  if (sessionTimer) return;
  sessionTimer = setInterval(() => {
    sessionSeconds++;
    document.getElementById('timerDisplay').textContent = fmtTime(sessionSeconds);
  }, 1000);
}

function stopSessionTimer() { clearInterval(sessionTimer); sessionTimer = null; }

function toggleNight() {
  document.body.classList.toggle('night-mode');
  document.getElementById('nightBtn').classList.toggle('active');
}

function closeNotif() { document.getElementById('upsellNotif').classList.remove('show'); }

function fmtTime(s) {
  s = Math.floor(s);
  return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60);
}
