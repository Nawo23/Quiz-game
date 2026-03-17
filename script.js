// Quiz Data
const quizData = [
    {
        question: "What is the capital of Japan?",
        answers: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
        correct: 2
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "Who painted the Mona Lisa?",
        answers: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
        correct: 2
    },
    {
        question: "What is the chemical symbol for Gold?",
        answers: ["Go", "Gd", "Au", "Ag"],
        correct: 2
    },
    {
        question: "Which programming language was created by Brendan Eich?",
        answers: ["Python", "Java", "JavaScript", "C++"],
        correct: 2
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: 3
    },
    {
        question: "In which year did World War II end?",
        answers: ["1943", "1944", "1945", "1946"],
        correct: 2
    },
    {
        question: "What is the powerhouse of the cell?",
        answers: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"],
        correct: 2
    },
    {
        question: "Who wrote '1984'?",
        answers: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "H.G. Wells"],
        correct: 1
    },
    {
        question: "What is the speed of light in vacuum (approx.)?",
        answers: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"],
        correct: 0
    }
];

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const endScreen = document.getElementById('end-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionCounter = document.getElementById('question-counter');
const scoreDisplay = document.getElementById('score-display');
const progressFill = document.getElementById('progress-fill');
const questionText = document.getElementById('question-text');
const answersGrid = document.getElementById('answers-grid');
const feedbackBar = document.getElementById('feedback-bar');
const feedbackText = document.getElementById('feedback-text');
const resultIcon = document.getElementById('result-icon');
const resultTitle = document.getElementById('result-title');
const resultScore = document.getElementById('result-score');
const resultMessage = document.getElementById('result-message');

// Game State
let currentQuestionIndex = 0;
let score = 0;
let acceptingAnswers = false;

// Initialize
function init() {
    startBtn.addEventListener('click', startGame);
    nextBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        loadQuestion();
    });
    restartBtn.addEventListener('click', restartGame);
}

// Start Game
function startGame() {
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
}

// Load Question
function loadQuestion() {
    // Reset state
    acceptingAnswers = true;
    nextBtn.classList.add('hidden');
    feedbackBar.classList.remove('show', 'correct', 'wrong');
    
    // Update progress
    const progress = ((currentQuestionIndex) / quizData.length) * 100;
    progressFill.style.width = `${progress}%`;
    questionCounter.textContent = `Question ${currentQuestionIndex + 1}/${quizData.length}`;
    scoreDisplay.textContent = `Score: ${score}`;
    
    // Get current question
    const currentQuestion = quizData[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    
    // Clear and populate answers
    answersGrid.innerHTML = '';
    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.dataset.index = index;
        button.addEventListener('click', selectAnswer);
        answersGrid.appendChild(button);
        
        // Staggered animation
        button.style.opacity = '0';
        button.style.transform = 'translateY(10px)';
        setTimeout(() => {
            button.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            button.style.opacity = '1';
            button.style.transform = 'translateY(0)';
        }, 100 + (index * 50));
    });
}

// Select Answer
function selectAnswer(e) {
    if (!acceptingAnswers) return;
    acceptingAnswers = false;
    
    const selectedBtn = e.target;
    const selectedIndex = parseInt(selectedBtn.dataset.index);
    const currentQuestion = quizData[currentQuestionIndex];
    const isCorrect = selectedIndex === currentQuestion.correct;
    
    // Disable all buttons
    const allBtns = answersGrid.querySelectorAll('.answer-btn');
    allBtns.forEach(btn => btn.disabled = true);
    
    // Show correct/wrong styling
    if (isCorrect) {
        selectedBtn.classList.add('correct');
        score++;
        scoreDisplay.textContent = `Score: ${score}`;
        feedbackText.textContent = "Correct! Well done.";
        feedbackBar.classList.add('show', 'correct');
    } else {
        selectedBtn.classList.add('wrong');
        allBtns[currentQuestion.correct].classList.add('correct');
        feedbackText.textContent = `Wrong! The answer was: ${currentQuestion.answers[currentQuestion.correct]}`;
        feedbackBar.classList.add('show', 'wrong');
    }
    
    // Show next button or end game
    setTimeout(() => {
        if (currentQuestionIndex < quizData.length - 1) {
            nextBtn.classList.remove('hidden');
        } else {
            endGame();
        }
    }, 1000);
}

// End Game
function endGame() {
    quizScreen.classList.remove('active');
    endScreen.classList.add('active');
    
    resultScore.textContent = score;
    progressFill.style.width = '100%';
    
    // Dynamic result messages
    if (score === 10) {
        resultIcon.className = 'result-icon trophy';
        resultIcon.innerHTML = `<svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`;
        resultTitle.textContent = "Perfect Score!";
        resultMessage.textContent = "You're a true Quiz Master!";
    } else if (score >= 7) {
        resultIcon.className = 'result-icon good';
        resultIcon.innerHTML = `<svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`;
        resultTitle.textContent = "Great Job!";
        resultMessage.textContent = "You really know your stuff!";
    } else if (score >= 5) {
        resultIcon.className = 'result-icon good';
        resultIcon.innerHTML = `<svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`;
        resultTitle.textContent = "Good Effort!";
        resultMessage.textContent = "Keep learning and improving!";
    } else {
        resultIcon.className = 'result-icon try-again';
        resultIcon.innerHTML = `<svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`;
        resultTitle.textContent = "Keep Trying!";
        resultMessage.textContent = "Practice makes perfect!";
    }
}

// Restart Game
function restartGame() {
    endScreen.classList.remove('active');
    currentQuestionIndex = 0;
    score = 0;
    startGame();
}

// Start
init();