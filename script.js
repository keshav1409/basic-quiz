const questions = [
    {
        question: "HTML is considered as ______ ?",
        answers: [
            { text: "programming language", correct: false },
            { text: "oop language", correct: false },
            { text: "high level language", correct: false },
            { text: "markup language", correct: true }
        ]
    },
    {
        question: "The HTML tag that specifies a CSS style embedded in an element is called ____?",
        answers: [
            { text: "Design", correct: false },
            { text: "Style", correct: true },
            { text: "Modify", correct: false },
            { text: "Define", correct: false }
        ]
    },
    {
        question: "If we want to set the style for just one element, which css selector will we use?",
        answers: [
            { text: "Id", correct: true },
            { text: "Class", correct: false },
            { text: "Text", correct: false },
            { text: "Name", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.textContent = "Next";
    scoreElement.textContent = "";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("btn");
        button.addEventListener("click", () => selectAnswer(answer.correct));
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(correct) {
    if (correct) {
        score++;
    }
    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
});

function showScore() {
    resetState();
    questionElement.textContent = "Quiz Completed!";
    scoreElement.textContent =` Your Score: ${score} / ${questions.length};`
    nextButton.textContent = "Play Again";
    nextButton.style.display = "block";
    nextButton.addEventListener("click", startQuiz);
}

startQuiz();