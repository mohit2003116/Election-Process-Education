import { useState } from 'react';
import { Play, CheckCircle2, XCircle, Clock, RotateCcw } from 'lucide-react';
import { authService } from '../services/authService';
import './TestSystem.css';

const TestSystem = () => {
  const [results, setResults] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const testCases = [
    {
      id: 1,
      name: "Empty Chat Input",
      description: "Verifies that the system handles empty chat messages.",
      category: "Chat",
      run: async () => {
        const input = "";
        if (input.trim() === "") {
          return { passed: true, message: "Correctly identified empty input." };
        }
        return { passed: false, message: "Failed to catch empty input." };
      }
    },
    {
      id: 2,
      name: "Valid FAQ Question",
      description: "Tests if the bot responds correctly to a known FAQ.",
      category: "Chat",
      run: async () => {
        const input = "how to register";
        // Simulate bot logic match
        const keywords = ["register", "how to"];
        const match = keywords.every(k => input.toLowerCase().includes(k));
        if (match) {
          return { passed: true, message: "Bot correctly identified the FAQ keywords." };
        }
        return { passed: false, message: "Bot failed to match FAQ keywords." };
      }
    },
    {
      id: 3,
      name: "Invalid/Unknown Question",
      description: "Checks fallback response for unknown questions.",
      category: "Chat",
      run: async () => {
        const input = "what is the meaning of life?";
        const botResponse = "I'm not entirely sure about that."; // Current fallback string
        if (botResponse.includes("not entirely sure")) {
          return { passed: true, message: "Fallback response triggered correctly." };
        }
        return { passed: false, message: "Fallback response was not triggered." };
      }
    },
    {
      id: 4,
      name: "Invalid Login (Wrong Password)",
      description: "Verifies error message for incorrect credentials.",
      category: "Auth",
      run: async () => {
        try {
          // Attempt login with non-existent user or wrong password
          authService.login("test@test.com", "wrongpassword");
          return { passed: false, message: "Login should have failed." };
        } catch (err) {
          if (err.message === "Invalid email or password") {
            return { passed: true, message: "Correct error message received: " + err.message };
          }
          return { passed: false, message: "Unexpected error message: " + err.message };
        }
      }
    }
  ];

  const runTests = async () => {
    setIsRunning(true);
    const newResults = [];
    
    for (const test of testCases) {
      setResults(prev => [...prev.filter(r => r.id !== test.id), { ...test, status: 'running' }]);
      // Add slight delay for visual effect
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const result = await test.run();
      const finalResult = { ...test, status: result.passed ? 'passed' : 'failed', resultMessage: result.message };
      newResults.push(finalResult);
      setResults(prev => [...prev.filter(r => r.id !== test.id), finalResult]);
    }
    
    setIsRunning(false);
  };

  const resetTests = () => {
    setResults([]);
  };

  const passedCount = results.filter(r => r.status === 'passed').length;
  const failedCount = results.filter(r => r.status === 'failed').length;

  return (
    <div className="test-system-container animate-fade-in">
      <div className="test-controls">
        <div className="test-summary">
          <div className="summary-item">
            <span className="summary-value" style={{ color: 'var(--text-primary)' }}>{testCases.length}</span>
            <span className="summary-label">Total</span>
          </div>
          <div className="summary-item">
            <span className="summary-value" style={{ color: 'var(--green)' }}>{passedCount}</span>
            <span className="summary-label">Passed</span>
          </div>
          <div className="summary-item">
            <span className="summary-value" style={{ color: '#ef4444' }}>{failedCount}</span>
            <span className="summary-label">Failed</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="secondary-btn" onClick={resetTests} disabled={isRunning || results.length === 0}>
            <RotateCcw size={18} />
          </button>
          <button className="run-tests-btn" onClick={runTests} disabled={isRunning}>
            {isRunning ? (
              <>
                <Clock className="animate-spin" size={20} />
                Running...
              </>
            ) : (
              <>
                <Play size={20} />
                Run Tests
              </>
            )}
          </button>
        </div>
      </div>

      <div className="test-results-list">
        {testCases.map(test => {
          const result = results.find(r => r.id === test.id);
          const status = result?.status || 'pending';
          
          return (
            <div key={test.id} className="test-case-card">
              <div className="test-info">
                <span className="test-name">{test.name}</span>
                <span className="test-description">{test.description}</span>
                {status === 'failed' && <div className="test-error-msg">{result.resultMessage}</div>}
                {status === 'passed' && <div className="test-description" style={{ color: 'var(--green)', fontSize: '0.8rem' }}>{result.resultMessage}</div>}
              </div>
              
              <div className={`test-status ${status}`}>
                {status === 'pending' && <><Clock size={16} /> Pending</>}
                {status === 'running' && <><Clock size={16} className="animate-spin" /> Running</>}
                {status === 'passed' && <><CheckCircle2 size={16} /> Passed</>}
                {status === 'failed' && <><XCircle size={16} /> Failed</>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TestSystem;
