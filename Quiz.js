// Questions Array

let questions = [
    {
        question: "What is the full form of HTML?",
        options: [
            "Hypertext Markup Language",
            "Hyperplane Language",
            "Hyper Language",
            "None of the above"
        ],
        correctOption: "Hypertext Markup Language"
    },

    {
        question: "What is the full form of CSS?",
        options: [
            "Style Language",
            "Cascading Style Sheets",
            "Hyper Style",
            "None of the above"
        ],
        correctOption: "Cascading Style Sheets"
    },

    {
        question: "What is the full form of JS?",
        options: [
            "Java Structure",
            "Jolly Script",
            "JavaScript",
            "None of the above"
        ],
        correctOption: "JavaScript"
    }
];


// DOM Elements

let instructionsContainer = document.getElementById("instructions-container");

let questionsContainer = document.getElementById("questions-container");

let resultContainer = document.getElementById("result-container");

let startBtn = document.getElementById("startBtn");

let nextBtn = document.getElementById("nextBtn");

let restartBtn = document.getElementById("restartBtn");

let quest = document.getElementById("quest");

let btns = document.getElementsByClassName("btn");

let timer = document.getElementById("timer");

let progressBar = document.getElementById("progress-bar");

let questionNumber = document.getElementById("question-number");

let answeredCount = document.getElementById("answered-count");

let result = document.getElementById("result");

let resultMessage = document.getElementById("result-message");

let correctCount = document.getElementById("correct-count");

let wrongCount = document.getElementById("wrong-count");

let percentage = document.getElementById("percentage");


// Variables

let count = 0;

let marks = 0;

let correct = 0;

let wrong = 0;

let isClicked = false;

let timeLeft = 600;

let interval;

let answered = 0;


// Initial Display

instructionsContainer.style.display = "block";

questionsContainer.style.display = "none";

resultContainer.style.display = "none";


// Start Examination

startBtn.onclick = function () {

    instructionsContainer.style.display = "none";

    questionsContainer.style.display = "block";

    resultContainer.style.display = "none";

    startQuiz();

};


// Start Quiz

function startQuiz() {

    timeLeft = 600;

    count = 0;

    marks = 0;

    correct = 0;

    wrong = 0;

    answered = 0;

    isClicked = false;

    nextBtn.disabled = true;

    updateTimer();

    loadQuestion();

    clearInterval(interval);

    interval = setInterval(function () {

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {

            clearInterval(interval);

            showResult();

        }

    }, 1000);

}


// Load Question

function loadQuestion() {

    if (count >= questions.length) {

        showResult();

        return;

    }

    isClicked = false;

    nextBtn.disabled = true;

    quest.textContent = questions[count].question;

    questionNumber.textContent =
        `Question ${count + 1} / ${questions.length}`;

    progressBar.style.width =
        (count / questions.length) * 100 + "%";


    for (let i = 0; i < 4; i++) {

        btns[i].textContent = questions[count].options[i];

        btns[i].disabled = false;

        btns[i].className = "btn";

    }

    answeredCount.textContent = `Answered: ${answered}`;

    if (count === questions.length - 1) {

        nextBtn.textContent = "Submit Examination ✓";

    } else {

        nextBtn.textContent = "Next Question →";

    }

}


// Option Selection

for (let i = 0; i < 4; i++) {

    btns[i].onclick = function () {

        if (isClicked) {

            return;

        }

        isClicked = true;

        answered++;

        let selectedAnswer = btns[i].textContent;

        let correctAnswer = questions[count].correctOption;


        if (selectedAnswer === correctAnswer) {

            btns[i].classList.add("correct");

            marks += 2;

            correct++;

        } else {

            btns[i].classList.add("wrong");

            marks--;

            wrong++;

            // Highlight Correct Answer

            for (let j = 0; j < 4; j++) {

                if (btns[j].textContent === correctAnswer) {

                    btns[j].classList.add("correct");

                }

            }

        }


        // Disable All Options

        for (let j = 0; j < 4; j++) {

            btns[j].disabled = true;

        }

        answeredCount.textContent = `Answered: ${answered}`;

        nextBtn.disabled = false;

    };

}


// Next Question

nextBtn.onclick = function () {

    count++;

    if (count >= questions.length) {

        showResult();

    } else {

        loadQuestion();

    }

};


// Timer

function updateTimer() {

    let minutes = Math.floor(timeLeft / 60);

    let seconds = timeLeft % 60;

    timer.textContent =
        `⏱ ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;


    if (timeLeft <= 60) {

        timer.style.backgroundColor = "#f8d7da";

        timer.style.color = "red";

    } else {

        timer.style.backgroundColor = "#fff0f0";

        timer.style.color = "#e74c3c";

    }

}


// Show Result

function showResult() {

    clearInterval(interval);

    instructionsContainer.style.display = "none";

    questionsContainer.style.display = "none";

    resultContainer.style.display = "block";


    let totalQuestions = questions.length;

    let percentageValue = (correct / totalQuestions) * 100;

    result.textContent = `${marks} Marks`;

    correctCount.textContent = correct;

    wrongCount.textContent = wrong;

    percentage.textContent = percentageValue.toFixed(2) + "%";


    if (percentageValue >= 80) {

        resultMessage.textContent = "🎉 Excellent! Outstanding performance!";

    } else if (percentageValue >= 50) {

        resultMessage.textContent = "👏 Good job! Keep practicing.";

    } else {

        resultMessage.textContent = "📚 Keep learning. You can do better!";

    }

}


// Restart Quiz

restartBtn.onclick = function () {

    clearInterval(interval);

    instructionsContainer.style.display = "block";

    questionsContainer.style.display = "none";

    resultContainer.style.display = "none";

};