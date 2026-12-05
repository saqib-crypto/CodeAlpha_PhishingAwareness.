
const questions = [
  {
    question: "1. What is phishing?",
    options: [
      "A method of improving internet speed",
      "A cyberattack that tricks people into revealing information",
      "A computer programming language",
      "A method of backing up files"
    ],
    answer: 1,
    explanation: "Phishing tricks people into sharing sensitive information such as passwords or banking details."
  },
  {
    question: "2. Which is a warning sign of a phishing email?",
    options: [
      "A familiar sender you have verified",
      "A message demanding immediate action",
      "An email you were expecting",
      "A normal newsletter you subscribed to"
    ],
    answer: 1,
    explanation: "Attackers often create urgency or fear to make victims act without checking."
  },
  {
    question: "3. Is HTTPS proof that a website is genuine?",
    options: [
      "Yes, every HTTPS website is safe",
      "Yes, it guarantees the company is genuine",
      "No, fake websites can also use HTTPS",
      "Only on mobile phones"
    ],
    answer: 2,
    explanation: "HTTPS encrypts the connection, but it does not prove that the website owner is trustworthy."
  },
  {
    question: "4. What should you do if an unknown email asks for your OTP?",
    options: [
      "Share it immediately",
      "Reply with your password",
      "Ignore the request and verify it independently",
      "Forward it to friends"
    ],
    answer: 2,
    explanation: "Never share your OTP. Verify unexpected requests using an official contact method."
  },
  {
    question: "5. What is social engineering?",
    options: [
      "Building computer hardware",
      "Manipulating people into revealing information or taking actions",
      "Creating a social media account",
      "Installing an operating system"
    ],
    answer: 1,
    explanation: "Social engineering uses psychological manipulation, such as fear, urgency or fake authority."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  answered = false;

  const container = document.getElementById("quiz-container");

  if (!container) return;

  const q = questions[currentQuestion];

  container.innerHTML = `
    <p>Question ${currentQuestion + 1} of ${questions.length}</p>
    <h3>${q.question}</h3>
    <div class="quiz-options">
      ${q.options.map((option, index) => `
        <button onclick="checkAnswer(${index})">${option}</button>
      `).join("")}
    </div>
    <div id="quiz-feedback"></div>
  `;
}

function checkAnswer(selected) {
  if (answered) return;

  answered = true;

  const q = questions[currentQuestion];
  const feedback = document.getElementById("quiz-feedback");
  const buttons = document.querySelectorAll(".quiz-options button");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === q.answer) {
      button.classList.add("correct");
    } else if (index === selected) {
      button.classList.add("incorrect");
    }
  });

  if (selected === q.answer) {
    score++;
    feedback.innerHTML = `
      <p class="correct-text">Correct answer!</p>
      <p>${q.explanation}</p>
    `;
  } else {
    feedback.innerHTML = `
      <p class="incorrect-text">Incorrect answer.</p>
      <p>${q.explanation}</p>
    `;
  }

  feedback.innerHTML += `
    <button class="next-btn" onclick="nextQuestion()">
      ${currentQuestion === questions.length - 1 ? "See My Result" : "Next Question"}
    </button>
  `;
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const percentage = Math.round((score / questions.length) * 100);

  let message = "Keep learning and practise your phishing awareness skills.";

  if (percentage === 100) {
    message = "Excellent! You have a strong understanding of phishing awareness.";
  } else if (percentage >= 60) {
    message = "Good work! Review the lessons to improve further.";
  }

  document.getElementById("quiz-container").innerHTML = `
    <div class="quiz-result">
      <h2>Assessment Completed!</h2>
      <h1>${score} / ${questions.length}</h1>
      <h3>${percentage}% Score</h3>
      <p>${message}</p>
      <button onclick="startQuiz()">Try Again</button>
    </div>
  `;
}
