import { useState, useEffect } from 'react';
import { MessageSquare, Bot, Calendar, History as HistoryIcon } from 'lucide-react';
import { dbService } from '../services/dbService';
import { useAuth } from '../context/AuthContext';
import './History.css';

const History = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const userHistory = dbService.getUserHistory(user.id);
      setHistory(userHistory);
    }
    setLoading(false);
  }, [user]);

  if (loading) return <div className="history-container">Loading...</div>;

  if (!user) {
    return (
      <div className="history-container">
        <div className="empty-history">
          <HistoryIcon size={48} className="icon" />
          <h3>Please Login</h3>
          <p>You need to be logged in to view your chat history.</p>
        </div>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="history-container">
        <div className="empty-history">
          <MessageSquare size={48} className="icon" />
          <h3>No History Yet</h3>
          <p>Start a conversation with the assistant to see your history here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="history-container animate-fade-in">
      {history.map((item) => (
        <div key={item.id} className="history-card">
          <div className="history-question">
            <MessageSquare size={20} className="icon" />
            <h4>{item.question}</h4>
          </div>
          <div className="history-answer">
            <Bot size={20} className="icon" />
            <p>{item.answer}</p>
          </div>
          <div className="history-meta">
            <Calendar size={14} style={{ marginRight: '4px' }} />
            {new Date(item.timestamp).toLocaleDateString()} at {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default History;
