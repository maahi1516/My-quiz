const quizData = [
    {
        question: "Which language runs natively inside a web browser?",
        choices: ["Python", "Java", "JavaScript", "C++"],
        correct: 2
    },
    {
        question: "What does HTML stand for?",
        choices: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlink Technology Management Language", "Home Tool Markup Language"],
        correct: 0
    },
    {
        question: "Which hosting platform allows you to drag-and-drop folders for free deployment?",
        choices: ["AWS Cloud", "Netlify", "Oracle Server", "Apache Web"],
        correct: 1
    },
    {
        question: "What file name do web servers look for by default to act as the homepage?",
        choices: ["main.html", "home.html", "quiz.html", "index.html"],
        correct: 3
    },
    {
        question: "Which CSS framework utilizes small utility classes directly inside HTML tags?",
        choices: ["Tailwind CSS", "Bootstrap", "Sass", "Materialize"],
        correct: 0
    }
];

let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextButton = document.getElementById("next-btn");
const progressText = document.getElementById("progress-text");
const progressBar = document.getElementById("progress-bar");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const finalScoreText = document.getElementById("final-score");
const restartButton = document.getElementById("restart-btn");

function loadQuestion() {
    hasAnswered = false;
    nextButton.classList.add("hidden");
    optionsContainer.innerHTML = "";

    const totalQuestions = quizData.length;
    const progressPercent = ((currentQuestionIndex) / totalQuestions) * 100;
    progressText.innerText = `Question ${currentQuestionIndex + 1}/${totalQuestions}`;
    progressBar.style.width = `${progressPercent}%`;

    const currentQuiz = quizData[currentQuestionIndex];
    questionText.innerText = currentQuiz.question;

    currentQuiz.choices.forEach((choice, index) => {
        const button = document.createElement("button");
        button.innerText = choice;
        button.className = "w-full text-left font-medium px-5 py-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer transition-all duration-200 shadow-sm flex items-center justify-between group";
        button.addEventListener("click", () => handleChoiceSelection(index, button));
        optionsContainer.appendChild(button);
    });
}

function handleChoiceSelection(selectedIndex, clickedButton) {
    if (hasAnswered) return;
    hasAnswered = true;

    const currentQuiz = quizData[currentQuestionIndex];
    const correctIndex = currentQuiz.correct;
    const buttons = optionsContainer.querySelectorAll("button");

    buttons.forEach((btn, idx) => {
        btn.classList.remove("hover:bg-slate-50", "cursor-pointer");
        if (idx === correctIndex) {
            btn.className = "w-full text-left font-semibold px-5 py-3.5 rounded-xl border-2 border-emerald-500 bg-emerald-50 text-emerald-800 transition-all duration-200 flex items-center justify-between";
            btn.innerHTML += `<span class="bg-emerald-500 text-white rounded-full p-0.5"><svg xmlns="http://w3.org" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg></span>`;
        } else if (idx === selectedIndex && selectedIndex !== correctIndex) {
            btn.className = "w-full text-left font-semibold px-5 py-3.5 rounded-xl border-2 border-rose-500 bg-rose-50 text-rose-800 transition-all duration-200 flex items-center justify-between";
            btn.innerHTML += `<span class="bg-rose-500 text-white rounded-full p-0.5"><svg xmlns="http://w3.org" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4"><path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" /></svg></span>`;
        } else {
            btn.classList.add("opacity-50");
        }
    });

    if (selectedIndex === correctIndex) score++;
    nextButton.classList.remove("hidden");
}

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        progressBar.style.width = "100%";
        quizScreen.classList.add("hidden");
        resultScreen.classList.remove("hidden");
        finalScoreText.innerText = `${score} / ${quizData.length}`;
    }
});

restartButton.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    loadQuestion();
});

loadQuestion();
