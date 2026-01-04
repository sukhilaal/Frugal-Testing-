Dynamic Quiz Application
========================

Description:
------------
This is a dynamic quiz application built with PHP, HTML, CSS, and JavaScript. 
It features category selection, difficulty levels, a countdown timer, and 
detailed result analysis using charts.

Project Files:
--------------
1. index.php    - Main application file (Landing, Quiz, and Result pages).
2. style.css    - Contains all styling, animations, and responsive layout rules.
3. quiz.js      - Handles quiz logic, data, timer, and Chart.js integration.
4. QuizTest.java- Selenium WebDriver script for automated testing.

How to Run the Application:
---------------------------
1. Double-click 'index.php' to open it in your default web browser. 
   (Note: variable features work entirely with JavaScript, so no local server is required).
2. Select a Category and Difficulty.
3. Click "Start Quiz".

How to Run the Automation Test:
-------------------------------
1. Ensure you have Java and Selenium WebDriver libraries configured in your IDE (Eclipse/IntelliJ).
2. Open 'QuizTest.java'.
3. Update the 'appUrl' variable if necessary (currently set to absolute file path).
4. Run the Java file to verify the following scenarios:
   - Landing Page Verification
   - Start Quiz
   - Question Navigation
   - Answer Selection
   - Result Calculation

Technologies Used:
------------------
- PHP (File structure)
- HTML5 / CSS3
- JavaScript (Logic)
- Chart.js (Visualization)
- Selenium WebDriver (Testing)
