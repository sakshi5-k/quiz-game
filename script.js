const quizzes = {
  general: [
    {
      question: "What is the capital of France?",
      options: ["Paris", "Berlin", "Madrid", "Rome"],
      answer: "Paris"
    },
    {
      question: "Who wrote 'Hamlet'?",
      options: ["Shakespeare", "Dante", "Homer", "Goethe"],
      answer: "Shakespeare"
    }
  ],
  math: [
    {
      question: "What is 5 + 7?",
      options: ["10", "12", "14", "15"],
      answer: "12"
    },
    {
      question: "What is 9 × 3?",
      options: ["27", "21", "18", "24"],
      answer: "27"
    }
  ]
};

let currentQuiz = [];
let currentQuestionIndex = 0;
let score = 0;

function startQuiz(type) {
  document.getElementById('home').style.display = 'none';
  document.getElementById('quiz').style.display = 'block';

  if (type === 'random') {
    const allQuestions = [...quizzes.general, ...quizzes.math];
    currentQuiz = shuffleArray(allQuestions).slice(0, 4);
  } else {
    currentQuiz = quizzes[type];
  }

  currentQuestionIndex = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  const questionObj = currentQuiz[currentQuestionIndex];
  document.getElementById('question').textContent = questionObj.question;

  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = "";

  questionObj.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.onclick = () => checkAnswer(option);
    optionsDiv.appendChild(button);
  });
}

function checkAnswer(selectedOption) {
  const correctAnswer = currentQuiz[currentQuestionIndex].answer;
  if (selectedOption === correctAnswer) {
    score++;
  }

  document.querySelectorAll('#options button').forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correctAnswer) {
      btn.style.backgroundColor = 'lightgreen';
    } else if (btn.textContent === selectedOption) {
      btn.style.backgroundColor = 'lightcoral';
    }
  });
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < currentQuiz.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById('quiz').innerHTML = `
    <h2>Quiz Completed!</h2>
    <p>Your score is ${score} out of ${currentQuiz.length}.</p>
    <button onclick="location.reload()">Restart</button>
  `;
}

function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}