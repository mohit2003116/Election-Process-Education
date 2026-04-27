import { ChevronRight, Layers, BookOpen, MessageSquare } from 'lucide-react';
import './HeroSection.css';

const HeroSection = ({ setActiveTab }) => {
  return (
    <div className="hero-container animate-fade-in">
      <div className="hero-content">
        <div className="badge glass-panel">
          <span className="badge-dot"></span>
          Empowering Indian Voters
        </div>
        
        <h1 className="hero-title">
          Understand the <br/>
          <span className="gradient-text">World's Largest Democracy</span>
        </h1>
        
        <p className="hero-description">
          Your interactive guide to the Indian election process. Learn how leaders are chosen, understand your rights, and test your knowledge.
        </p>
        
        <div className="hero-cta">
          <button className="primary-btn" onClick={() => setActiveTab('process')}>
            Explore Process
            <ChevronRight size={20} />
          </button>
          <button className="secondary-btn" onClick={() => setActiveTab('learn')}>
            View Flashcards
          </button>
        </div>
      </div>

      <div className="hero-features">
        <div className="feature-card glass-panel" onClick={() => setActiveTab('process')}>
          <div className="feature-icon" style={{ background: 'rgba(255, 153, 51, 0.1)', color: 'var(--saffron)' }}>
            <Layers size={28} />
          </div>
          <h3>Step-by-Step</h3>
          <p>Follow the timeline from notification to results.</p>
        </div>
        
        <div className="feature-card glass-panel" onClick={() => setActiveTab('learn')}>
          <div className="feature-icon" style={{ background: 'rgba(255, 255, 255, 0.1)', color: 'var(--white)' }}>
            <BookOpen size={28} />
          </div>
          <h3>Learn Basics</h3>
          <p>Bite-sized flashcards to grasp key concepts quickly.</p>
        </div>
        
        <div className="feature-card glass-panel" onClick={() => setActiveTab('quiz')}>
          <div className="feature-icon" style={{ background: 'rgba(19, 136, 8, 0.1)', color: 'var(--green)' }}>
            <MessageSquare size={28} />
          </div>
          <h3>Test Knowledge</h3>
          <p>Engaging quizzes to verify what you've learned.</p>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
