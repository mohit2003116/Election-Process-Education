import { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import './Flashcard.css';

const flashcards = [
  {
    id: 1,
    question: "What is the Election Commission of India (ECI)?",
    answer: "An autonomous constitutional authority responsible for administering election processes in India at the national and state levels."
  },
  {
    id: 2,
    question: "What is the Model Code of Conduct (MCC)?",
    answer: "A set of guidelines issued by the ECI to regulate political parties and candidates prior to elections, ensuring free and fair elections."
  },
  {
    id: 3,
    question: "What is a VVPAT?",
    answer: "Voter Verifiable Paper Audit Trail. It's a machine attached to the EVM that prints a slip with the candidate's symbol to verify the vote was cast correctly."
  },
  {
    id: 4,
    question: "What is the voting age in India?",
    answer: "18 years. It was lowered from 21 years to 18 years by the 61st Constitutional Amendment Act in 1988."
  },
  {
    id: 5,
    question: "What does NOTA stand for?",
    answer: "None Of The Above. It allows a voter to reject all candidates in a constituency if they feel none are suitable."
  }
];

const FlashcardCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % flashcards.length);
    }, 200); // Wait for unflip animation
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
    }, 200);
  };

  return (
    <div className="flashcard-container">
      <div className="flashcard-wrapper">
        <button className="nav-arrow left" onClick={prevCard}>
          <ChevronLeft size={32} />
        </button>

        <div className="flashcard-scene" onClick={() => setIsFlipped(!isFlipped)}>
          <div className={`flashcard ${isFlipped ? 'is-flipped' : ''}`}>
            
            <div className="flashcard-face flashcard-front glass-panel">
              <span className="card-counter">{currentIndex + 1} / {flashcards.length}</span>
              <h3>{flashcards[currentIndex].question}</h3>
              <div className="flip-hint">
                <RotateCw size={16} /> Click to reveal answer
              </div>
            </div>

            <div className="flashcard-face flashcard-back glass-panel">
              <span className="card-counter">{currentIndex + 1} / {flashcards.length}</span>
              <p>{flashcards[currentIndex].answer}</p>
            </div>

          </div>
        </div>

        <button className="nav-arrow right" onClick={nextCard}>
          <ChevronRight size={32} />
        </button>
      </div>
      
      <div className="carousel-dots">
        {flashcards.map((_, index) => (
          <button 
            key={index} 
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => { setIsFlipped(false); setTimeout(() => setCurrentIndex(index), 200); }}
          />
        ))}
      </div>
    </div>
  );
};

export default FlashcardCarousel;
