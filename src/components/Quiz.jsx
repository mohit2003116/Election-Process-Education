import { useState } from 'react';
import { CheckCircle2, XCircle, Trophy, ArrowRight, RefreshCcw } from 'lucide-react';
import './Quiz.css';

const quizData = [
  {
    question: "Who is responsible for conducting elections to the Lok Sabha and State Legislative Assemblies?",
    options: ["President of India", "Supreme Court", "Election Commission of India", "Parliament"],
    correctAnswer: 2,
    explanation: "The Election Commission of India (ECI) is the constitutional body responsible for administering elections in India."
  },
  {
    question: "What is the maximum number of members in the Lok Sabha as per the Constitution?",
    options: ["545", "552", "500", "250"],
    correctAnswer: 1,
    explanation: "The maximum strength of the Lok Sabha is 552 members."
  },
  {
    question: "When was the first General Election held in independent India?",
    options: ["1947-48", "1950-51", "1951-52", "1955-56"],
    correctAnswer: 2,
    explanation: "The first general elections in India were held between October 1951 and February 1952."
  },
  {
    question: "Which Constitutional Amendment lowered the voting age from 21 to 18 years?",
    options: ["42nd", "44th", "61st", "73rd"],
    correctAnswer: 2,
    explanation: "The 61st Constitutional Amendment Act of 1988 lowered the voting age for elections to the Lok Sabha and State Legislative Assemblies from 21 to 18 years."
  },
  {
    question: "What is VVPAT?",
    options: ["Voter Verified Paper Audit Trail", "Voting Validation Process And Tracking", "Voter Validation Polling And Tracking", "Verified Voting Paper Audit Trail"],
    correctAnswer: 0,
    explanation: "VVPAT stands for Voter Verified Paper Audit Trail, a system that provides a paper slip to voters confirming their vote was cast correctly."
  }
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);

  const handleOptionClick = (index) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setIsAnswerSubmitted(true);
    if (selectedOption === quizData[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
  };

  if (showResult) {
    return (
      <div className="quiz-container glass-panel result-container animate-fade-in">
        <Trophy size={64} className="trophy-icon" />
        <h2>Quiz Completed!</h2>
        <div className="score-display">
          <span className="score">{score}</span> / {quizData.length}
        </div>
        <p className="result-message">
          {score === quizData.length ? "Perfect! You're an election expert!" : 
           score >= quizData.length / 2 ? "Great job! You know your democracy well." : 
           "Good effort! Try again to improve your score."}
        </p>
        <button className="primary-btn" onClick={resetQuiz}>
          <RefreshCcw size={20} />
          Retake Quiz
        </button>
      </div>
    );
  }

  const q = quizData[currentQuestion];
  const isCorrect = selectedOption === q.correctAnswer;

  return (
    <div className="quiz-container glass-panel animate-fade-in">
      <div className="quiz-header">
        <div className="progress-bar-container">
          <div 
            className="progress-bar" 
            style={{ width: `${((currentQuestion + 1) / quizData.length) * 100}%` }}
          />
        </div>
        <span className="question-count">Question {currentQuestion + 1} of {quizData.length}</span>
      </div>

      <div className="question-section">
        <h3>{q.question}</h3>
      </div>

      <div className="options-section">
        {q.options.map((option, index) => {
          let optionClass = "option-btn";
          if (isAnswerSubmitted) {
            if (index === q.correctAnswer) optionClass += " correct";
            else if (index === selectedOption) optionClass += " incorrect";
          } else if (selectedOption === index) {
            optionClass += " selected";
          }

          return (
            <button 
              key={index}
              className={optionClass}
              onClick={() => handleOptionClick(index)}
              disabled={isAnswerSubmitted}
            >
              <div className="option-content">
                <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                <span className="option-text">{option}</span>
              </div>
              {isAnswerSubmitted && index === q.correctAnswer && <CheckCircle2 className="result-icon correct-icon" size={20} />}
              {isAnswerSubmitted && index === selectedOption && index !== q.correctAnswer && <XCircle className="result-icon incorrect-icon" size={20} />}
            </button>
          );
        })}
      </div>

      {isAnswerSubmitted && (
        <div className={`explanation-box animate-fade-in ${isCorrect ? 'success' : 'error'}`}>
          <p><strong>{isCorrect ? 'Correct!' : 'Incorrect.'}</strong> {q.explanation}</p>
        </div>
      )}

      <div className="quiz-footer">
        {!isAnswerSubmitted ? (
          <button 
            className="primary-btn submit-btn" 
            onClick={handleSubmit}
            disabled={selectedOption === null}
          >
            Submit Answer
          </button>
        ) : (
          <button className="primary-btn next-btn" onClick={handleNext}>
            {currentQuestion === quizData.length - 1 ? 'Finish Quiz' : 'Next Question'}
            <ArrowRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
