const questions = [
  {
    question: "人体で最も大きな筋肉はどれ？",
    answers: ["大胸筋", "大腿四頭筋", "広背筋", "大臀筋"],
    correct: 3
  },
  {
    question: "上腕二頭筋の反対側にある筋肉は？",
    answers: ["上腕三頭筋", "三角筋", "僧帽筋", "腹直筋"],
    correct: 0
  },
  {
    question: "腹筋ローラーで主に鍛えられる筋肉は？",
    answers: ["上腕二頭筋", "腹直筋", "ハムストリング", "大胸筋"],
    correct: 1
  },
  {
    question: "スクワットで最も大きく関与する筋肉は？",
    answers: ["大腿四頭筋", "広背筋", "僧帽筋", "三角筋"],
    correct: 0
  },
  {
    question: "肩を丸く見せる筋肉はどれ？",
    answers: ["僧帽筋", "三角筋", "広背筋", "腹直筋"],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

function showQuestion() {
  let q = questions[currentQuestion];
  questionEl.textContent = q.question;
  answersEl.innerHTML = "";
  q.answers.forEach((answer, index) => {
    const btn = document.createElement("div");
    btn.textContent = answer;
    btn.classList.add("answer");
    btn.addEventListener("click", () => checkAnswer(index));
    answersEl.appendChild(btn);
  });
}

function checkAnswer(index) {
  if (index === questions[currentQuestion].correct) {
    score++;
    alert("正解💯");
  } else {
    alert("不正解❌");
  }
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    questionEl.textContent = "クイズ終了！";
    answersEl.innerHTML = "";
    nextBtn.style.display = "none";
    resultEl.textContent = `あなたのスコアは ${score} / ${questions.length} です💪`;
  }
});

showQuestion();
