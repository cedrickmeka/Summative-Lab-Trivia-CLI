const readline = require('readline');

// Create interface for user input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Array of trivia questions
const questions = [
    {
        question: "What is the capital of France?",
        options: ["A) London", "B) Berlin", "C) Paris", "D) Madrid"],
        correct: "C"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["A) Venus", "B) Mars", "C) Jupiter", "D) Saturn"],
        correct: "B"
    },
    {
        question: "What is 2 + 2?",
        options: ["A) 3", "B) 4", "C) 5", "D) 6"],
        correct: "B"
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["A) Charles Dickens", "B) Mark Twain", "C) William Shakespeare", "D) Jane Austen"],
        correct: "C"
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["A) Atlantic", "B) Indian", "C) Arctic", "D) Pacific"],
        correct: "D"
    }
];

// Game variables
let score = 0;
let currentQuestion = 0;
let timer;

// Function to display welcome message
function showWelcome() {
    console.log("\n" + "=".repeat(30));
    console.log("    CLI TRIVIA GAME");
    console.log("=".repeat(30));
    console.log("Answer with A, B, C, or D");
    console.log("You have 15 seconds per question\n");
}

// Function to ask a question
function askQuestion() {
    // Check if game is over
    if (currentQuestion >= questions.length) {
        endGame();
        return;
    }

    // Get current question
    let question = questions[currentQuestion];
    
    // Display question
    console.log(`\nQuestion ${currentQuestion + 1}/${questions.length}:`);
    console.log(question.question);
    
    // Use forEach to display options (array iteration method)
    question.options.forEach(function(option) {
        console.log(option);
    });

    // Start 15-second timer (asynchronous feature)
    timer = setTimeout(function() {
        console.log("\nTime's up!");
        checkAnswer("", question.correct);
    }, 15000);

    // Get user input
    rl.question("\nYour answer: ", function(answer) {
        clearTimeout(timer); // Stop timer
        checkAnswer(answer.toUpperCase(), question.correct);
    });
}

// Function to check answer
function checkAnswer(userAnswer, correctAnswer) {
    if (userAnswer === correctAnswer) {
        console.log("Correct!");
        score++; // Increase score
    } else {
        console.log(`Wrong! The correct answer was ${correctAnswer}`);
    }
    
    currentQuestion++; // Move to next question
    
    // Wait 2 seconds before next question
    setTimeout(function() {
        askQuestion();
    }, 2000);
}

// Function to end game and show results
function endGame() {
    console.log("\n" + "=".repeat(30));
    console.log("         GAME OVER");
    console.log("=".repeat(30));
    console.log(`Final Score: ${score}/${questions.length}`);
    
    // Calculate percentage
    let percentage = (score / questions.length) * 100;
    
    // Give feedback based on score
    if (percentage >= 80) {
        console.log("Excellent work!");
    } else if (percentage >= 60) {
        console.log("Good job!");
    } else {
        console.log("Keep studying!");
    }
    
    // Ask if user wants to play again
    playAgain();
}

// Function to ask if user wants to play again
function playAgain() {
    rl.question("\nWould you like to play again? (y/n): ", function(answer) {
        if (answer.toLowerCase() === 'y') {
            // Reset game variables
            score = 0;
            currentQuestion = 0;
            console.log("\nStarting new game...");
            askQuestion();
        } else {
            console.log("Thanks for playing!");
            rl.close();
        }
    });
}

// Function to start the game
function startGame() {
    showWelcome();
    rl.question("Press Enter to start...", function() {
        askQuestion();
    });
}

// Start the trivia game
startGame();