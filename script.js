// script.js — Buzz In trivia quiz logic

const QUESTIONS = [
  {
    q: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1
  },
  {
    q: "What is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: 3
  },
  {
    q: "Who wrote the play 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
    answer: 1
  },
  {
    q: "What is the chemical symbol for gold?",
    options: ["Gd", "Go", "Au", "Ag"],
    answer: 2
  },
  {
    q: "Which country is home to the kangaroo?",
    options: ["South Africa", "Brazil", "Australia", "India"],
    answer: 2
  },
  {
    q: "How many continents are there on Earth?",
    options: ["5", "6", "7", "8"],
    answer: 2
  },
  {
    q: "What is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    answer: 2
  },
  {
    q: "Which language has the most native speakers worldwide?",
    options: ["English", "Hindi", "Mandarin Chinese", "Spanish"],
    answer: 2
  },
  {
    q: "What gas do plants primarily absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    answer: 2
  },
  {
    q: "In which year did the Titanic sink?",
    options: ["1905", "1912", "1918", "1923"],
    answer: 1
  },
  {
    q:"How many people in the world?",
    options:["8.30Billion", "4 billion", "10 billion", "10 lakh"],
    answer:1
  },
  {
  q: "How many people are there in the world?",
  options: ["8.30 Billion", "4 Billion", "10 Billion", "10 Lakh"],
  answer: 0
},
{
  q: "Which is the most populous country in the world?",
  options: ["China", "USA", "India", "Indonesia"],
  answer: 2
},
{
  q: "Which is the second most populous country in the world?",
  options: ["India", "China", "USA", "Pakistan"],
  answer: 1
},
{
  q: "In which year did the world's population reach 8 billion?",
  options: ["2018", "2020", "2022", "2024"],
  answer: 2
},
{
  q: "What is the world's population growth rate approximately in 2026?",
  options: ["0.83%", "2.5%", "5%", "0.1%"],
  answer: 0
},
{
  q: "Which is the largest continent by population?",
  options: ["Africa", "Europe", "Asia", "South America"],
  answer: 2
},
{
  q: "What is the world's average life expectancy in 2026?",
  options: ["about 60 years", "about 65 years", "about 74 years", "about 90 years"],
  answer: 2
},
{
  q: "Which country has the largest land area in the world?",
  options: ["China", "USA", "Canada", "Russia"],
  answer: 3
},
{
  q: "Which is the smallest country in the world by area?",
  options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
  answer: 1
},
{
  q: "What is the currently the world's tallest building?",
  options: ["Shanghai Tower", "Burj Khalifa", "One World Trade Center", "Merdeka 118"],
  answer: 1
},
{
  q: "Which ocean is the largest by area?",
  options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
  answer: 3
},
{
  q: "Which river is the longest in the world?",
  options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
  answer: 1
},
{
  q: "Which is the most spoken native language in the world?",
  options: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
  answer: 2
},
{
  q: "How many countries are officially recognized members of the United Nations?",
  options: ["180", "193", "205", "220"],
  answer: 1
},
{
  q: "Which continent has the most countries?",
  options: ["Asia", "Europe", "Africa", "South America"],
  answer: 2
},
];

const TIME_PER_QUESTION = 20; // seconds

let currentIndex = 0;
let score = 0;
let timeLeft = TIME_PER_QUESTION;
let timerInterval = null;
let answered = false;
const questionResults = []; // 'correct' | 'wrong' for progress track

// DOM refs
const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('timer');
const timerBar = document.getElementById('timerBar');
const qNumEl = document.getElementById('qNum');
const qTotalEl = document.getElementById('qTotal');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const progressTrack = document.getElementById('progressTrack');
const quizCard = document.getElementById('quizCard');
const resultCard = document.getElementById('resultCard');
const finalScoreEl = document.getElementById('finalScore');
const resultLineEl = document.getElementById('resultLine');
const restartBtn = document.getElementById('restartBtn');

qTotalEl.textContent = QUESTIONS.length;

function buildProgressTrack() {
  progressTrack.innerHTML = '';
  QUESTIONS.forEach((_, i) => {
    const seg = document.createElement('div');
    seg.className = 'progress-seg';
    if (i === currentIndex) seg.classList.add('current');
    progressTrack.appendChild(seg);
  });
}

function updateProgressTrack() {
  const segs = progressTrack.children;
  questionResults.forEach((result, i) => {
    segs[i].classList.remove('current');
    segs[i].classList.add(result);
  });
  if (currentIndex < segs.length) {
    segs[currentIndex].classList.add('current');
  }
}

function loadQuestion() {
  answered = false;
  timeLeft = TIME_PER_QUESTION;

  const data = QUESTIONS[currentIndex];
  qNumEl.textContent = currentIndex + 1;
  questionEl.textContent = data.q;

  optionsEl.innerHTML = '';
  data.options.forEach((optionText, i) => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.textContent = optionText;
    btn.addEventListener('click', () => selectOption(i));
    optionsEl.appendChild(btn);
  });

  updateProgressTrack();
  updateTimerDisplay();
  startTimer();
}

function startTimer() {
  clearInterval(timerInterval);
  timerBar.style.width = '100%';
  timerBar.style.background = 'var(--gold)';
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      selectOption(null); // time's up, no answer selected
    }
  }, 1000);
}

function updateTimerDisplay() {
  timerEl.textContent = timeLeft;
  timerEl.classList.toggle('warn', timeLeft <= 3);
  const pct = (timeLeft / TIME_PER_QUESTION) * 100;
  timerBar.style.width = pct + '%';
  timerBar.style.background = timeLeft <= 3 ? 'var(--coral)' : 'var(--gold)';
}

function selectOption(selectedIndex) {
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);

  const data = QUESTIONS[currentIndex];
  const buttons = optionsEl.querySelectorAll('.option');
  const isCorrect = selectedIndex === data.answer;

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === data.answer) btn.classList.add('correct');
    if (i === selectedIndex && !isCorrect) btn.classList.add('wrong');
  });

  if (isCorrect) {
    score++;
    scoreEl.textContent = String(score).padStart(3, '0');
    questionResults.push('correct');
  } else {
    questionResults.push('wrong');
    quizCard.classList.add('shake');
    setTimeout(() => quizCard.classList.remove('shake'), 350);
  }

  updateProgressTrack();

  setTimeout(() => {
    currentIndex++;
    if (currentIndex < QUESTIONS.length) {
      loadQuestion();
    } else {
      showResult();
    }
  }, 900);
}

function showResult() {
  quizCard.classList.add('hidden');
  resultCard.classList.remove('hidden');

  finalScoreEl.textContent = `${score} / ${QUESTIONS.length}`;

  let line;
  const pct = score / QUESTIONS.length;
  if (pct === 1) line = "Perfect round. You buzzed in on everything.";
  else if (pct >= 0.7) line = "Strong showing — you know your stuff.";
  else if (pct >= 0.4) line = "Decent run. A few more and you're golden.";
  else line = "Rough round — hit play again and buzz back in.";
  resultLineEl.textContent = line;
}

function restartQuiz() {
  currentIndex = 0;
  score = 0;
  questionResults.length = 0;
  scoreEl.textContent = '000';
  resultCard.classList.add('hidden');
  quizCard.classList.remove('hidden');
  buildProgressTrack();
  loadQuestion();
}
const passBtn = document.getElementById('passBtn');
passBtn.addEventListener('click', () => {
  if (answered) return;
  selectOption(null); // treat pass same as time running out — no answer given
});

restartBtn.addEventListener('click', restartQuiz);

// Init
buildProgressTrack();
loadQuestion();