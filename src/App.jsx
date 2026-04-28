import { useState, useCallback } from 'react';
import './App.css';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Timeline from './components/Timeline';
import FlashcardCarousel from './components/FlashcardCarousel';
import Quiz from './components/Quiz';
import ChatAssistant from './components/ChatAssistant';
import History from './components/History';
import AuthModal from './components/AuthModal';
import TestSystem from './components/TestSystem';
import { ToastContainer } from './components/Toast';
import { AuthProvider } from './context/AuthContext';

function AppContent() {

  const [activeTab, setActiveTab] = useState('home');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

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
      case 'history':
        return (
          <div className="animate-fade-in">
            <h2 className="section-title gradient-text">Your Chat History</h2>
            <p className="section-subtitle">Review your past conversations with our AI assistant.</p>
            <History />
          </div>
        );
      case 'tests':
        return (
          <div className="animate-fade-in">
            <h2 className="section-title gradient-text">System Diagnostics</h2>
            <p className="section-subtitle">Run automated tests to verify the application's integrity.</p>
            <TestSystem />
          </div>
        );
      default:
        return <HeroSection setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="app-container">
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        openAuth={() => setIsAuthModalOpen(true)} 
      />
      <main className="main-content">
        {renderContent()}
      </main>
      <ChatAssistant addToast={addToast} />
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        addToast={addToast}
      />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}


function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}


export default App;
