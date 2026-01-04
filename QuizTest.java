
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;
import java.util.List;

public class QuizTest {

    public static void main(String[] args) {
        // Set path to your ChromeDriver executable
        // System.setProperty("webdriver.chrome.driver", "path/to/chromedriver");

        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

        try {
            // 1. Verify Landing Page
            // NOTE: Update this URL to the actual path where you host/open the file
            // If opening locally as a file: "file:///C:/Users/omsri/OneDrive/Desktop/Fugal%20testing/index.php"
            String appUrl = "file:///C:/Users/omsri/OneDrive/Desktop/Fugal%20testing/index.php";
            driver.get(appUrl);
            driver.manage().window().maximize();

            String pageTitle = driver.getTitle();
            String pageUrl = driver.getCurrentUrl();

            System.out.println("Page Title: " + pageTitle);
            System.out.println("Page URL: " + pageUrl);

            if (!pageTitle.equals("Dynamic Quiz App")) {
                throw new RuntimeException("Title mismatch! Found: " + pageTitle);
            }

            // 2. Start Quiz
            System.out.println("Starting Quiz...");
            
            // Select Category (Science)
            WebElement scienceCard = wait.until(ExpectedConditions.elementToBeClickable(By.cssSelector(".selection-card[data-value='science']")));
            scienceCard.click();
            
            // Select Difficulty (Easy)
            WebElement easyBtn = driver.findElement(By.cssSelector(".diff-btn[data-value='easy']"));
            easyBtn.click();
            
            // Click Start
            WebElement startBtn = driver.findElement(By.cssSelector(".btn-primary"));
            startBtn.click();

            // Verify First Question is Displayed
            WebElement questionText = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("question-text")));
            System.out.println("Quiz Started. Q1: " + questionText.getText());

            // 3. Question Navigation & Answer Selection
            int totalQuestions = 3; // Based on our Science/Easy data
            
            for (int i = 1; i <= totalQuestions; i++) {
                System.out.println("Answering Question " + i);
                
                // Wait for options to load
                List<WebElement> options = wait.until(ExpectedConditions.visibilityOfAllElementsLocatedBy(By.className("option-btn")));
                
                if (options.isEmpty()) {
                    throw new RuntimeException("No options found for question " + i);
                }

                // Select the 2nd option (Index 1) for every question as per test scenario example
                // Or try to answer correctly if we want high score. 
                // Creating a logic to click the "correct" one is hard without knowing logic, so we click the first or second.
                // Request said: "verify the question text and answer options, then directly select the answer"
                
                // Printing options
                for (WebElement opt : options) {
                    System.out.println(" - " + opt.getText());
                }
                
                // Selecting an option (e.g., the 2nd one)
                // Note: The app automatically moves to next question after selection (with 500ms delay)
                options.get(1).click();
                
                // Wait for next question or results (The app logic handles transition)
                // We sleep briefly to allow the transition animation
                Thread.sleep(1000); 
            }

            // 4. Submit Quiz
            // In our current JS implementation, the quiz submits automatically after the last question.
            // But if there was a specific submit button *after* questions, we would click it.
            // Our app shows results immediately after last question answer.
            
            // 5. Score Calculation
            System.out.println("Verifying Results...");
            WebElement resultScreen = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("result-screen")));
            
            if (!resultScreen.isDisplayed()) {
                throw new RuntimeException("Result screen not displayed!");
            }

            WebElement scoreVal = driver.findElement(By.id("score-val"));
            WebElement correctVal = driver.findElement(By.id("correct-val"));
            WebElement totalTime = driver.findElement(By.id("time-val"));

            System.out.println("Final Score: " + scoreVal.getText());
            System.out.println("Correct Answers: " + correctVal.getText());
            System.out.println("Total Time: " + totalTime.getText() + "s");

            System.out.println("Test Passed Successfully!");

        } catch (Exception e) {
            e.printStackTrace();
            System.out.println("Test Failed: " + e.getMessage());
        } finally {
            // Close browser
             driver.quit();
        }
    }
}
