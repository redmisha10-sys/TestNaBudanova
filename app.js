/* ============================================================
   1. CONFIG
   ============================================================ */
const CONFIG = {

  title: "Тест на Буданова",
  subtitle: "Оселедець дуже смачний.",
  disclaimer: "Державна Рада імені Пса Патрона надав П’ятий Універсал, щоб ввести аксіому Буданова в Конституцію України. Вона каже, що цей тест має повне право довести, що ви Буданов.",

  questions: [
    {
      text: "Ти сіґма?",
      options: [
        { label: "Так.", score: 0 },
        { label: "Ні.", score: 1 },
        { label: "Я бойкотую вашу конспірологію.", score: 2 }
      ]
    },
    {
      text: "Ти сіґмабой?",
      options: [
        { label: "Так.", score: 1 },
        { label: "Ні.", score: 0 },
        { label: "Я висловлюю недовіру і острах до ваших неологізмів, що є небезпечними для державного суверенітету.", score: 0 }
      ]
    },
    {
      text: "Ти екоактивіст?",
      options: [
        { label: "Так.", score: 1 },
        { label: "Ні.", score: 2 },
        { label: "Я люблю білгородське ППО.", score: 1 },
        { label: "Нафта це дуже неефективне і шкідливе пальне, вона набагато корисніша, коли палає і приносить значне естетичне задоволення.", score: 0 }
      ]
    },
    {
      text: "Чим Ви займалися в Сребрениці 14 серпня 2008 року?",
      options: [
        { label: "Чимось дуже корисним.", score: 2 },
        { label: "Не скажу.", score: 1 },
        { label: "Їв оселедця.", score: 0 }
      ]
    },
    {
      text: "Ти любиш грецькі літери?",
      options: [
        { label: "сіґма сіґма бой сіґма бой сіґма бой сіґма сіґма бой сіґма бой сіґма бой сіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бойсіґма сіґма бой сіґма бой сіґма бой.", score: 1 },
        { label: "Не скажу.", score: 0 },
        { label: "Так.", score: 2 }
      ]
    },
    {
      text: "У вас є чотири кінцівки, яка з них буданівська?",
      options: [
        { label: "Буданівська.", score: 2 },
        { label: "Рука.", score: 1 },
        { label: "Немає 4 кінцівки.", score: 0 }
      ]
    },
    {
      text: "Який твій улюблений вид спорту?",
      options: [
        { label: "Плавання.", score: 2 },
        { label: "Бавовно-вирощування.", score: 0 },
        { label: "Від’ємне вспливання.", score: 1 }
      ]
    },
    {
      text: "Чим займається твій улюблений крейсер?",
      options: [
        { label: "Моїм улюбленим видом спорту.", score: 0 },
        { label: "Не скажу.", score: 0 },
        { label: "Арєщкі бігбоб.", score: 2 }
      ]
    },
    {
      text: "Який у вас настрій, коли ви бачите керченський міст?",
      options: [
        { label: "Бавовняний.", score: 0 },
        { label: "Душевний", score: 2 },
        { label: "Домашній.", score: 1 },
        { label: "Органічний.", score: 0 },
        { label: "Хочеться зробити на собі оселедця.", score: 1.5 }
      ]
    },
    {
      text: "Ви любите бавовну?",
      options: [
        { label: "Лише органічну.", score: 1 },
        { label: "Лише мостову", score: 2 },
        { label: "Лише екоактивістичну.", score: 0 },
        { label: "Так.", score: 2 },
        { label: "Не скажу.", score: 0.5 }
      ]
    }
  ],

  results: [
    {
      min: 0, max: 3.99,
      title: "Астанавітєсь!",
      text: "Хто це сказав, що є щось поганого в тому, що я підтримую страусів? Я тобі зараз поясню, зайдеш до мене окремо, у мой любімий горад, і побачиш, що в тумбачкє не лежить новорічна йолка."
    },
    {
      min: 4, max: 7.99,
      title: "Ти - кримський міст",
      text: "Вітаю! Твою ідентичність було розшифровано великим Тисяча чотириста вісімдесят восьмим законом фізики Пса Патрона. Тебе буде розміновано через [f’(67228x⁹-1488+217000+14x²/47x⁷+69x⁵+7x³-98x⁶); x=9⁵*3³-7⁷] секунд."
    },
    {
      min: 8, max: 11.99,
      title: "Ти бавовна",
      text: "Не ображайся, це комплімент. Ти м’яка, тепла, і від тебе всі тікають."
    },
    {
      min: 12, max: 999,
      title: "Ти не Кирило Буданов",
      text: "Нічо не вдіяти з цим. Однак Пес Патрон тобі дозволив їсти оселедця за хоробрість Пса Патрона. З’їсти оселедця це інвестиція в майбутнє, не пропусти її та інвестуй хоробрістю Пса Патрона, ця інвестиція вам жоска відплатить."
    }
  ]
};

/* ============================================================
   2. STATE
   ============================================================ */
const $ = (sel) => document.querySelector(sel);

const state = { index: 0, score: 0, locked: false };

/* ============================================================
   3. MUSIC
   ============================================================ */
const music   = document.getElementById('bg-music');
const muteBtn = document.getElementById('mute-btn');
let musicStarted = false;

function startMusic() {
  if (musicStarted) return;
  musicStarted = true;

  music.volume = 0;
  const p = music.play();
  if (p) p.catch(() => {}); // autoplay blocked → user can tap 🔊

  let v = 0;
  const fade = setInterval(() => {
    v = Math.min(0.35, v + 0.02);
    music.volume = v;
    if (v >= 0.35) clearInterval(fade);
  }, 100);
}

muteBtn.addEventListener('click', () => {
  if (music.paused) {
    music.play().catch(() => {});
    muteBtn.textContent = '🔊';
  } else {
    music.pause();
    muteBtn.textContent = '🔇';
  }
});

/* ============================================================
   4. BUDANOV FLASH
   ============================================================ */
const budanovFlash = document.getElementById('budanov-flash');
let flashTimer = null;

function showBudanov() {
  budanovFlash.classList.add('show');
  clearTimeout(flashTimer);
  flashTimer = setTimeout(() => {
    budanovFlash.classList.remove('show');
  }, 800);
}

/* ============================================================
   5. ENGINE
   ============================================================ */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.toggle('active', s.id === id);
  });
}

function findResult(score) {
  return CONFIG.results.find(r => score >= r.min && score <= r.max)
      || CONFIG.results[CONFIG.results.length - 1];
}

function getMaxScore() {
  return CONFIG.questions.reduce((sum, q) =>
    sum + Math.max(...q.options.map(o => o.score || 0)), 0);
}

function initStartScreen() {
  $('#test-title').textContent      = CONFIG.title;
  $('#test-subtitle').textContent   = CONFIG.subtitle;
  $('#test-disclaimer').textContent = CONFIG.disclaimer;
}

function startQuiz() {
  startMusic();
  state.index = 0;
  state.score = 0;
  state.locked = false;

  if (!CONFIG.questions.length) {
    console.warn('No questions configured.');
    return;
  }

  showScreen('screen-quiz');
  renderQuestion();
}

function renderQuestion() {
  const total    = CONFIG.questions.length;
  const question = CONFIG.questions[state.index];

  if (!question) { renderResult(); return; }

  $('#progress-bar').style.width = `${(state.index / total) * 100}%`;
  $('#counter').textContent      = `Питання ${state.index + 1} з ${total}`;
  $('#question-text').textContent = question.text;

  const optionsEl = $('#options');
  optionsEl.innerHTML = '';

  // 15% chance every option on this question reads "бавовна"
  const cottonMode = Math.random() < 0.15;

  question.options.forEach(option => {
    const btn = document.createElement('button');
    btn.className   = 'btn';
    btn.type        = 'button';
    btn.textContent = cottonMode ? 'бавовна' : option.label;

    btn.addEventListener('click', () => {
      if (state.locked) return;
      state.locked = true;

      // 6% chance of a Budanov flash
      if (Math.random() < 0.06) showBudanov();

      state.score += option.score || 0;
      state.index += 1;

      setTimeout(() => {
        state.locked = false;
        renderQuestion();
      }, 140);
    });

    optionsEl.appendChild(btn);
  });

  const screen = $('#screen-quiz');
  screen.classList.remove('active');
  void screen.offsetWidth;
  screen.classList.add('active');
}

function renderResult() {
  $('#progress-bar').style.width = '100%';
  const result = findResult(state.score);
  $('#result-title').textContent = result.title;
  $('#result-text').textContent  = result.text;
  showScreen('screen-result');
}

/* ============================================================
   6. CERTIFICATE DOWNLOAD
   ============================================================ */
function downloadCertificate() {
  const result = findResult(state.score);
  const canvas = document.createElement('canvas');
  canvas.width  = 800;
  canvas.height = 1000;
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#161a23';
  ctx.fillRect(0, 0, 800, 1000);

  // Double border
  ctx.strokeStyle = '#8b5cf6';
  ctx.lineWidth = 6;
  ctx.strokeRect(30, 30, 740, 940);
  ctx.lineWidth = 2;
  ctx.strokeRect(46, 46, 708, 908);

  // Header
  ctx.textAlign = 'center';
  ctx.fillStyle = '#8b5cf6';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText('ДЕРЖАВНА РАДА ІМЕНІ ПСА ПАТРОНА', 400, 120);

  ctx.fillStyle = '#e9ecf3';
  ctx.font = 'bold 42px sans-serif';
  ctx.fillText('СЕРТИФІКАТ', 400, 200);
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('про будановість', 400, 250);

  // Divider
  ctx.strokeStyle = '#262c39';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, 300);
  ctx.lineTo(650, 300);
  ctx.stroke();

  // Result title
  ctx.fillStyle = '#a78bfa';
  ctx.font = 'bold 32px sans-serif';
  wrapText(ctx, result.title, 400, 380, 680, 42);

  // Score
  ctx.fillStyle = '#98a1b3';
  ctx.font = '20px sans-serif';
  ctx.fillText(`Рівень Буданова: ${state.score} / ${getMaxScore()}`, 400, 500);

  // Result text
  ctx.fillStyle = '#e9ecf3';
  ctx.font = '18px sans-serif';
  wrapText(ctx, result.text, 400, 560, 660, 28);

  // Footer
  ctx.strokeStyle = '#262c39';
  ctx.beginPath();
  ctx.moveTo(150, 880);
  ctx.lineTo(650, 880);
  ctx.stroke();

  ctx.fillStyle = '#6b7385';
  ctx.font = 'italic 16px sans-serif';
  ctx.fillText('Цей сертифікат не має юридичної сили. Мабуть.', 400, 920);

  ctx.font = '14px sans-serif';
  ctx.fillText('Підписано: Пес Патрон 🐕', 400, 955);

  // Download
  const link = document.createElement('a');
  link.download = `budanov-${state.score}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let lineY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, lineY);
      line = words[i] + ' ';
      lineY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, lineY);
}

/* ============================================================
   7. WIRING
   ============================================================ */
$('#start-btn').addEventListener('click', startQuiz);

$('#restart-btn').addEventListener('click', () => {
  showScreen('screen-start');
  state.index = 0;
  state.score = 0;
  state.locked = false;
  $('#progress-bar').style.width = '0%';
});

$('#download-btn').addEventListener('click', downloadCertificate);

initStartScreen();