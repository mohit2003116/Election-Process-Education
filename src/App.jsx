import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Timeline from './components/Timeline';
import FlashcardCarousel from './components/FlashcardCarousel';
import Quiz from './components/Quiz';
import ChatAssistant from './components/ChatAssistant';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HeroSection setActiveTab={setActiveTab} />;
      case 'process':
        return (
          <div className="animate-fade-in">
            <h2 className="section-title gradient-text">Election Process</h2>
            <p className="section-subtitle">Understanding the journey of Indian democracy step by step.</p>
            <Timeline />
          </div>
        );
      case 'learn':
        return (
          <div className="animate-fade-in">
            <h2 className="section-title gradient-text">Learn the Basics</h2>
            <p className="section-subtitle">Swipe through these flashcards to learn essential concepts.</p>
            <FlashcardCarousel />
          </div>
        );
      case 'quiz':
        return (
          <div className="animate-fade-in">
            <h2 className="section-title gradient-text">Test Your Knowledge</h2>
            <p className="section-subtitle">Take this quick quiz to see how much you know about Indian elections.</p>
            <Quiz />
          </div>
        );
      default:
        return <HeroSection setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="app-container">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        {renderContent()}
      </main>
      <ChatAssistant />
    </div>
  );
}

export default App;
