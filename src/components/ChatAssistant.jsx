import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { dbService } from '../services/dbService';
import './ChatAssistant.css';

const faqs = {
  "how to register": "You can register to vote online through the National Voters' Service Portal (NVSP) by filling Form 6, or offline by submitting Form 6 to your Electoral Registration Officer (ERO).",
  "voting age": "The voting age in India is 18 years. You must be 18 on the qualifying date (usually 1st January of the year of revision of electoral roll).",
  "what is evm": "EVM stands for Electronic Voting Machine. It is used to cast votes electronically instead of using ballot papers.",
  "how to check name in voter list": "You can check your name on the electoral search portal (electoralsearch.in) using your EPIC number or basic details.",
  "what is mcc": "The Model Code of Conduct is a set of guidelines issued by the Election Commission to regulate political parties and candidates during elections.",
  "documents required for voting": "You need your EPIC (Voter ID card). If you don't have it, you can use other approved IDs like Aadhaar, PAN card, Driving License, or Passport."
};

const getBotResponse = (input) => {
  const lowerInput = input.toLowerCase();
  
  // Basic NLP matching
  for (const [key, answer] of Object.entries(faqs)) {
    if (lowerInput.includes(key.split(' ')[0]) && lowerInput.includes(key.split(' ')[key.split(' ').length -1])) {
      return answer;
    }
    // simple fallback matching
    if (lowerInput.includes(key)) return answer;
  }

  if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
    return "Hello! I am your Election Assistant. You can ask me how to register, what an EVM is, or about the voting age.";
  }

  return "I'm not entirely sure about that. Try asking me about 'how to register', 'voting age', 'what is evm', or 'documents required for voting'.";
};

const ChatAssistant = ({ addToast }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Namaste! I'm your Election Assistant. How can I help you understand the Indian election process today?", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const { user } = useAuth();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) {
      addToast('Please enter a question.', 'error');
      return;
    }

    const userMsg = input.trim();

    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setInput('');

    // Simulate network delay
    setTimeout(() => {
      const botResponse = getBotResponse(userMsg);
      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
      
      // Save to database if user is logged in
      if (user) {
        dbService.saveChatMessage(user.id, userMsg, botResponse);
      }
    }, 600);
  };


  return (
    <>
      {/* Floating Action Button */}
      <button 
        className={`chat-fab ${isOpen ? 'hidden' : ''}`} 
        onClick={() => setIsOpen(true)}
      >
        <MessageSquare size={24} />
      </button>

      {/* Chat Window */}
      <div className={`chat-window glass-panel ${isOpen ? 'open' : ''}`}>
        <div className="chat-header">
          <div className="chat-header-title">
            <Bot size={20} color="var(--saffron)" />
            <h3>Election Assistant</h3>
          </div>
          <button className="close-btn" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="chat-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message-wrapper ${msg.isBot ? 'bot' : 'user'}`}>
              {msg.isBot && <div className="avatar bot-avatar"><Bot size={14} /></div>}
              <div className={`message bubble ${msg.isBot ? 'bot-bubble' : 'user-bubble'}`}>
                {msg.text}
              </div>
              {!msg.isBot && <div className="avatar user-avatar"><User size={14} /></div>}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form className="chat-input-area" onSubmit={handleSend}>
          <div className="input-container">
            <label htmlFor="chat-input" className="input-label">Enter your question</label>
            <div className="input-row">
              <input 
                id="chat-input"
                type="text" 
                placeholder="Type here..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <div className="button-group">
                <button type="button" className="clear-btn" onClick={() => setMessages([{ text: "Namaste! I'm your Election Assistant. How can I help you understand the Indian election process today?", isBot: true }])} title="Clear Chat">
                  Clear
                </button>
                <button type="submit" className="submit-btn" disabled={!input.trim()}>
                  Submit
                </button>
              </div>
            </div>
          </div>
        </form>

      </div>
    </>
  );
};

export default ChatAssistant;
