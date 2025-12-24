# CLI Trivia Game

A command-line interface trivia game built with JavaScript that provides an engaging quiz experience with timed questions and immediate feedback.

## Features

- **Interactive CLI**: User-friendly command-line interface
- **Timed Questions**: 15-second timer per question
- **Immediate Feedback**: Real-time correct/incorrect responses
- **Score Tracking**: Final score and performance feedback
- **Replay Option**: Play multiple rounds
- **Question Variety**: Multiple-choice questions with 4 options each

## Requirements Met

### User Interactions
- ✅ Select answers to questions
- ✅ Get feedback on their answer
- ✅ Get feedback when the game is over
- ✅ Time the game
- ✅ Start a quiz game
- ✅ View quiz questions sequentially

### JavaScript Features
- ✅ Integrate loops and functions
- ✅ Develop a user friendly CLI
- ✅ Integrate asynchronous JavaScript feature: timers
- ✅ Use an array (questions array)
- ✅ Use array iteration methods (map, forEach)

## How to Run

1. Make sure you have Node.js installed
2. Navigate to the project directory
3. Run the game:
   ```bash
   node trivia.js
   ```
   or
   ```bash
   npm start
   ```

## Game Flow

1. Welcome screen displays
2. Press Enter to start
3. Answer each question within 15 seconds
4. Receive immediate feedback
5. View final score and performance rating
6. Option to play again

## Code Structure

- **TriviaGame Class**: Main game logic and state management
- **Questions Array**: Trivia questions with multiple choice options
- **Timer Functions**: Asynchronous timing for questions
- **Utility Functions**: Helper functions for game flow
- **User Input Handling**: CLI interaction management

## Performance Ratings

- 80%+ : Excellent work! 🏆
- 60-79%: Good job! 👍
- <60%  : Keep studying! 📚