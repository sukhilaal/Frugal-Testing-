// Quiz Data (Mock Database)
const quizData = {
    science: {
        easy: [
            { q: "What planet is known as the Red Planet?", options: ["Mars", "Venus", "Jupiter", "Saturn"], answer: 0 },
            { q: "What is H2O commonly known as?", options: ["Salt", "Water", "Pepper", "Sugar"], answer: 1 },
            { q: "How many legs does a spider have?", options: ["6", "8", "10", "12"], answer: 1 }
        ],
        medium: [
            { q: "What is the chemical symbol for Gold?", options: ["Ag", "Au", "Fe", "Cu"], answer: 1 },
            { q: "Which organ pumps blood in the human body?", options: ["Lungs", "Brain", "Heart", "Liver"], answer: 2 },
            { q: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Platinum"], answer: 2 }
        ],
        hard: [
            { q: "What is the speed of light?", options: ["299,792 km/s", "150,000 km/s", "1,080 km/h", "300,000 m/s"], answer: 0 },
            { q: "Who developed the theory of relativity?", options: ["Newton", "Einstein", "Tesla", "Hawking"], answer: 1 },
            { q: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi"], answer: 2 }
        ]
    },
    history: {
        easy: [
            { q: "Who was the first President of the USA?", options: ["Lincoln", "Washington", "Jefferson", "Adams"], answer: 1 },
            { q: "In which country are the Pyramids of Giza?", options: ["Peru", "Egypt", "Mexico", "China"], answer: 1 },
            { q: "Who discovered America?", options: ["Columbus", "Vasco da Gama", "Magellan", "Cook"], answer: 0 }
        ],
        medium: [
            { q: "When did WWII end?", options: ["1940", "1945", "1950", "1939"], answer: 1 },
            { q: "Who was known as the Maid of Orleans?", options: ["Joan of Arc", "Cleopatra", "Elizabeth I", "Marie Curie"], answer: 0 },
            { q: "Which empire built the Colosseum?", options: ["Greek", "Roman", "Ottoman", "Persian"], answer: 1 }
        ],
        hard: [
            { q: "Who was the first Emperor of Rome?", options: ["Julius Caesar", "Augustus", "Nero", "Trajan"], answer: 1 },
            { q: "In what year did the Titanic sink?", options: ["1910", "1912", "1915", "1920"], answer: 1 },
            { q: "Which war was fought between the North and South regarding slavery?", options: ["American Civil War", "WWI", "Cold War", "Vietnam War"], answer: 0 }
        ]
    },
    geography: {
        easy: [
            { q: "Which is the largest continent?", options: ["Africa", "Asia", "Europe", "North America"], answer: 1 },
            { q: "What is the capital of France?", options: ["London", "Berlin", "Madrid", "Paris"], answer: 3 },
            { q: "Which ocean is the largest?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], answer: 2 }
        ],
        medium: [
            { q: "Which country has the most population?", options: ["India", "USA", "China", "Russia"], answer: 0 },
            { q: "What is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: 1 },
            { q: "Which country is known as the Land of the Rising Sun?", options: ["China", "Korea", "Japan", "Thailand"], answer: 2 }
        ],
        hard: [
            { q: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], answer: 1 },
            { q: "Which desert is the largest in the world?", options: ["Sahara", "Gobi", "Antarctic", "Kalahari"], answer: 2 },
            { q: "What represents the letter 'K' in the phonetic alphabet?", options: ["Kilo", "King", "Kite", "Knight"], answer: 0 } // Random GK
        ]

    },
    technology: {
        easy: [
            { q: "What does CPU stand for?", options: ["Central Processing Unit", "Central Process Unit", "Computer Personal Unit", "Central Processor Unit"], answer: 0 },
            { q: "Who founded Microsoft?", options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Jeff Bezos"], answer: 1 },
            { q: "What is the main language of the web?", options: ["Python", "Java", "HTML", "C++"], answer: 2 }
        ],
        medium: [
            { q: "What does HTTP stand for?", options: ["Hyper Text Transfer Protocol", "High Text Transfer Protocol", "Hyper Text Transmission Protocol", "Hyper Transfer Text Protocol"], answer: 0 },
            { q: "Which company owns Android?", options: ["Apple", "Microsoft", "Google", "Samsung"], answer: 2 },
            { q: "What year was the iPhone first released?", options: ["2005", "2007", "2009", "2010"], answer: 1 }
        ],
        hard: [
            { q: "What does 'GUI' stand for?", options: ["Global User Interface", "Graphical User Interface", "General User Interface", "Guidance User Interface"], answer: 1 },
            { q: "Who is known as the father of Computer Science?", options: ["Alan Turing", "Charles Babbage", "Ada Lovelace", "John von Neumann"], answer: 0 },
            { q: "Which programming language is named after a snake?", options: ["Cobra", "Python", "Viper", "Anaconda"], answer: 1 }
        ]
    }
};

// State Variables
let currentCategory = '';
let currentDifficulty = '';
let questions = [];
let currentQuestionIndex = 0;
let userAnswers = []; // { question: "", selected: -1, correct: -1, time: 0 }
let timerInterval;
let timeLeft = 0;
let timePerQuestion = 30;

// DOM Elements
const landingScreen = document.getElementById('landing-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const timerDisplay = document.getElementById('timer-display');
const currentQSpan = document.getElementById('current-q');
const totalQSpan = document.getElementById('total-q');

// Selection Logic
document.querySelectorAll('.selection-card').forEach(card => {
    card.addEventListener('click', () => {
        document.querySelectorAll('.selection-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        currentCategory = card.getAttribute('data-value');
    });
});

document.querySelectorAll('.diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        currentDifficulty = btn.getAttribute('data-value');
        
        if (currentDifficulty === 'easy') timePerQuestion = 30;
        if (currentDifficulty === 'medium') timePerQuestion = 20;
        if (currentDifficulty === 'hard') timePerQuestion = 15;
    });
});

function startQuiz() {
    if (!currentCategory || !currentDifficulty) {
        alert('Please select both a category and a difficulty level.');
        return;
    }

    // Load Questions
    if (quizData[currentCategory] && quizData[currentCategory][currentDifficulty]) {
        questions = quizData[currentCategory][currentDifficulty];
    } else {
        // Fallback if combination doesn't exist, just load easy
       questions = quizData[currentCategory]['easy']; 
    }

    currentQuestionIndex = 0;
    userAnswers = [];
    
    // UI Switch
    landingScreen.classList.remove('active');
    quizScreen.classList.add('active');
    
    totalQSpan.innerText = questions.length;
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
        finishQuiz();
        return;
    }

    const q = questions[currentQuestionIndex];
    questionText.innerText = q.q;
    currentQSpan.innerText = currentQuestionIndex + 1;
    
    optionsContainer.innerHTML = '';
    q.options.forEach((opt, index) => {
        const btn = document.createElement('div');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => selectOption(index);
        optionsContainer.appendChild(btn);
    });

    // Reset Timer
    clearInterval(timerInterval);
    timeLeft = timePerQuestion;
    timerDisplay.innerText = timeLeft;
    startTimer();
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            // Auto submit with no answer or handle timeout
            submitAnswer(-1); // -1 indicates timeout/no answer
        }
    }, 1000);
}

function selectOption(index) {
    // Visual feedback
    const options = document.querySelectorAll('.option-btn');
    options.forEach(o => o.classList.remove('selected'));
    options[index].classList.add('selected');
    
    // Small delay to show selection then move on
    setTimeout(() => {
        submitAnswer(index);
    }, 500);
}

function submitAnswer(selectedIndex) {
    clearInterval(timerInterval);
    
    const timeSpent = timePerQuestion - timeLeft;
    const currentQ = questions[currentQuestionIndex];
    
    userAnswers.push({
        question: currentQ.q,
        options: currentQ.options,
        selected: selectedIndex,
        correct: currentQ.answer,
        time: timeSpent
    });

    currentQuestionIndex++;
    loadQuestion();
}

function finishQuiz() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    calculateResults();
}

function calculateResults() {
    let score = 0;
    let totalTime = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let skippedCount = 0;
    
    const reviewContainer = document.getElementById('review-container');
    reviewContainer.innerHTML = '';
    
    const timeLabels = [];
    const timeData = [];

    userAnswers.forEach((ans, index) => {
        totalTime += ans.time;
        timeLabels.push('Q' + (index + 1));
        timeData.push(ans.time);
        
        const isCorrect = ans.selected === ans.correct;
        const isSkipped = ans.selected === -1;
        
        let statusClass = 'incorrect';
        if (isCorrect) {
            score++;
            correctCount++;
            statusClass = 'correct';
        } else if (isSkipped) {
            skippedCount++;
        } else {
            incorrectCount++;
        }

        // Create Review Item
        const div = document.createElement('div');
        div.className = `review-item ${statusClass}`;
        
        const userAnsText = isSkipped ? 'Time Out' : ans.options[ans.selected];
        const correctAnsText = ans.options[ans.correct];
        
        div.innerHTML = `
            <div class="review-q"><span class="review-badge ${statusClass === 'correct' ? 'badge-green' : 'badge-red'}">${index + 1}</span> ${ans.question}</div>
            <div class="review-ans">
                <span style="color: ${isCorrect ? 'green' : 'red'}">Your answer: ${userAnsText}</span>
                <span style="color: green; font-weight: 600;">Correct: ${correctAnsText}</span>
                <span style="color: #666"><i class="fa-regular fa-clock"></i> ${ans.time}s</span>
            </div>
        `;
        reviewContainer.appendChild(div);
    });

    const percentage = Math.round((score / questions.length) * 100);
    
    // Update Stats
    document.getElementById('score-val').innerText = percentage + '%';
    document.getElementById('correct-val').innerText = correctCount;
    document.getElementById('incorrect-val').innerText = incorrectCount; // Combining incorrect + skipped effectively or separate
    document.getElementById('time-val').innerText = totalTime;
    
    // Render Charts
    renderCharts(correctCount, incorrectCount + skippedCount, timeLabels, timeData);
}

function renderCharts(correct, wrong, labels, data) {
    // Score Chart
    const ctxScore = document.getElementById('scoreChart').getContext('2d');
    new Chart(ctxScore, {
        type: 'doughnut',
        data: {
            labels: ['Correct', 'Incorrect'],
            datasets: [{
                data: [correct, wrong],
                backgroundColor: ['#10b981', '#ef4444'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });

    // Time Chart
    const ctxTime = document.getElementById('timeChart').getContext('2d');
    new Chart(ctxTime, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Seconds',
                data: data,
                backgroundColor: '#2a9d8f'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}
