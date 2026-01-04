<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dynamic Quiz App</title>
    <!-- CSS -->
    <link rel="stylesheet" href="style.css">
    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&display=swap" rel="stylesheet">
    <!-- Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Charts -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>

    <div class="container">
        <!-- Landing Screen -->
        <div id="landing-screen" class="screen active">
            <header>
                <div class="logo-icon"><i class="fa-solid fa-book-open"></i></div>
                <h1>Quiz Challenge</h1>
                <p class="subtitle">Test your knowledge across different categories and difficulty levels</p>
            </header>

            <div class="selection-group">
                <div class="group-title"><i class="fa-solid fa-bolt"></i> Choose a Category</div>
                <div class="cards_grid" id="category-grid">
                    <div class="selection-card" data-value="science">
                        <i class="fa-solid fa-atom"></i>
                        <p>Science</p>
                    </div>
                    <div class="selection-card" data-value="history">
                        <i class="fa-solid fa-clock-rotate-left"></i>
                        <p>History</p>
                    </div>
                    <div class="selection-card" data-value="geography">
                        <i class="fa-solid fa-globe"></i>
                        <p>Geography</p>
                    </div>
                    <div class="selection-card" data-value="technology">
                        <i class="fa-solid fa-microchip"></i>
                        <p>Technology</p>
                    </div>
                </div>
            </div>

            <div class="selection-group">
                <div class="group-title"><i class="fa-solid fa-trophy"></i> Select Difficulty</div>
                <div class="difficulty-options">
                    <div class="diff-btn" data-value="easy">
                        <strong>Easy</strong><br><small><i class="fa-regular fa-clock"></i> 30s per question</small>
                    </div>
                    <div class="diff-btn" data-value="medium">
                        <strong>Medium</strong><br><small><i class="fa-regular fa-clock"></i> 20s per question</small>
                    </div>
                    <div class="diff-btn" data-value="hard">
                        <strong>Hard</strong><br><small><i class="fa-regular fa-clock"></i> 15s per question</small>
                    </div>
                </div>
            </div>

            <button class="btn-primary" onclick="startQuiz()">Start Quiz</button>
        </div>

        <!-- Quiz Screen -->
        <div id="quiz-screen" class="screen">
            <div class="quiz-header">
                <div class="question-counter">Question <span id="current-q">1</span>/<span id="total-q">5</span></div>
                <div class="timer-badge">
                    <i class="fa-regular fa-clock"></i> <span id="timer-display">30</span>s
                </div>
            </div>

            <div class="question-text" id="question-text">
                Loading question...
            </div>

            <div class="options-grid" id="options-container">
                <!-- Dynamic Options -->
            </div>

            <div class="quiz-footer">
                <button id="next-btn" class="btn-primary" onclick="nextQuestion()">Next <i class="fa-solid fa-arrow-right"></i></button>
            </div>
        </div>

        <!-- Result Screen -->
        <div id="result-screen" class="screen">
            <header>
                <h1>Keep Practicing!</h1>
                <p class="subtitle">Here's your detailed performance breakdown</p>
            </header>

            <div class="stats-container">
                <div class="stat-card">
                    <div style="color: var(--primary-color)" class="stat-value" id="score-val">0%</div>
                    <div class="stat-label">Score</div>
                </div>
                <div class="stat-card" style="background: #f0fdf9">
                    <div style="color: #065f46" class="stat-value"><i class="fa-solid fa-check-circle"></i> <span id="correct-val">0</span></div>
                    <div class="stat-label">Correct</div>
                </div>
                <div class="stat-card" style="background: #fdf2f0">
                    <div style="color: #991b1b" class="stat-value"><i class="fa-solid fa-times-circle"></i> <span id="incorrect-val">0</span></div>
                    <div class="stat-label">Incorrect</div>
                </div>
                <div class="stat-card">
                    <div style="color: var(--primary-dark)" class="stat-value"><span id="time-val">0</span>s</div>
                    <div class="stat-label">Total Time</div>
                </div>
            </div>

            <div class="charts-area">
                <div class="chart-card">
                    <h5>Answer Distribution</h5>
                    <canvas id="scoreChart"></canvas>
                </div>
                <div class="chart-card">
                    <h5>Time Spent per Question</h5>
                    <canvas id="timeChart"></canvas>
                </div>
            </div>

            <div class="review-section">
                <h3>Question Review</h3>
                <div id="review-container">
                    <!-- Dynamic Review Items -->
                </div>
            </div>

            <button class="btn-primary" onclick="location.reload()" style="margin-top: 2rem">Try Again</button>
        </div>

    </div>

    <script src="quiz.js"></script>
</body>
</html>
