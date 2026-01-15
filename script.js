// QUIZ DATA (10 Funny + Intense Questions)
const quizData = [
  {
    question: "Alarm baje subah 6 baje aur tum bole:",
    options: ["Good morning life", "Bas 5 min aur", "Aaj chhutti", "Phone silent"],
    correct: 1
  },
  {
    question: "Crush bole: tum bohot ache ho 🙂",
    options: ["Shaadi pakki", "Friendzone", "Promotion", "System error"],
    correct: 1
  },
  {
    question: "Coding start karte hi sabse pehla output?",
    options: ["Hello World", "Bug", "Error 404", "Laptop band"],
    correct: 1
  },
  {
    question: "Career planning kab hoti hai?",
    options: ["School me", "College me", "Result ke baad", "Raat 2 baje"],
    correct: 3
  },
  {
    question: "Sabse bada jhooth?",
    options: ["Kal se padhunga", "Bas 1 reel", "Diet start", "Sab"],
    correct: 3
  },
  {
    question: "GitHub repo banane ke baad?",
    options: ["Project complete", "Readme likhenge", "Star ka wait", "Bhool jaate"],
    correct: 3
  },
  {
    question: "Interview se pehle confidence?",
    options: ["Full confident", "Thoda sa", "Google bharosa", "Andar se empty"],
    correct: 3
  },
  {
    question: "Sabse zyada motivation kab aati hai?",
    options: ["Exam ke baad", "Result ke pehle", "Raat me", "Kabhi nahi"],
    correct: 2
  },
  {
    question: "Life me sabse common excuse?",
    options: ["Time nahi hai", "Mood nahi hai", "Kal pakka", "Sab"],
    correct: 3
  },
  {
    question: "Ye quiz complete karne ke baad feel?",
    options: ["Developer ban gaya", "Life sorted", "Mazaa aaya", "Phir se start"],
    correct: 2
  }
];

// ELEMENTS
const startBtn = document.getElementById("start-btn");
const quizScreen = document.getElementById("quiz-screen");
const startScreen = document.getElementById("start-screen");
const resultScreen = document.getElementById("result-screen");

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");

const progressEl = document.getElementById("progress");
const scoreEl = document.getElementById("score");
const finalScoreEl = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");

// STATE
let currentQuestion = 0;
let score = 0;
let answered = false;

// START QUIZ
startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
});

// LOAD QUESTION
function loadQuestion() {
  answered = false;
  nextBtn.classList.add("hidden");
  optionsEl.innerHTML = "";

  const q = quizData[currentQuestion];
  questionEl.innerText = q.question;
  progressEl.innerText = `Question ${currentQuestion + 1}/${quizData.length}`;
  scoreEl.innerText = `Score: ${score}`;

  q.options.forEach((option, index) => {
    const li = document.createElement("li");
    li.innerText = option;
    li.addEventListener("click", () => selectOption(li, index));
    optionsEl.appendChild(li);
  });
}

// SELECT OPTION
function selectOption(selectedLi, index) {
  if (answered) return;
  answered = true;

  const correctIndex = quizData[currentQuestion].correct;
  const allOptions = optionsEl.children;

  if (index === correctIndex) {
    selectedLi.classList.add("correct");
    score++;
  } else {
    selectedLi.classList.add("wrong");
    allOptions[correctIndex].classList.add("correct");
  }

  nextBtn.classList.remove("hidden");
}

// NEXT QUESTION
nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

// SHOW RESULT
function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  finalScoreEl.innerText = `🎉 Your Score: ${score}/${quizData.length}`;
}

// RESTART
restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
});
