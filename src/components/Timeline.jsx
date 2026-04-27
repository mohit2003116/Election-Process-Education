import { useState } from 'react';
import { CalendarDays, Users, FileText, Megaphone, CheckSquare, BarChart } from 'lucide-react';
import './Timeline.css';

const Timeline = () => {
  const steps = [
    {
      id: 1,
      title: "Notification of Election",
      description: "The Election Commission of India (ECI) announces the election schedule. The Model Code of Conduct comes into effect immediately.",
      icon: <CalendarDays size={24} />,
      color: "var(--saffron)"
    },
    {
      id: 2,
      title: "Filing of Nominations",
      description: "Candidates submit their nomination papers along with affidavits detailing their assets, liabilities, and criminal records (if any).",
      icon: <FileText size={24} />,
      color: "#FFB870"
    },
    {
      id: 3,
      title: "Scrutiny & Withdrawal",
      description: "The Returning Officer scrutinizes the nominations. Candidates are given a window to withdraw their names if they wish.",
      icon: <Users size={24} />,
      color: "#FFFFFF"
    },
    {
      id: 4,
      title: "Campaigning",
      description: "Political parties and candidates campaign to win voter support. Campaigning stops 48 hours before polling day.",
      icon: <Megaphone size={24} />,
      color: "#A2D9A2"
    },
    {
      id: 5,
      title: "Polling Day",
      description: "Voters cast their votes using Electronic Voting Machines (EVMs) and VVPATs at designated polling booths.",
      icon: <CheckSquare size={24} />,
      color: "var(--green)"
    },
    {
      id: 6,
      title: "Counting & Results",
      description: "Votes are counted under strict security, and the results are declared. The party with the majority forms the government.",
      icon: <BarChart size={24} />,
      color: "var(--navy)"
    }
  ];

  const [activeStep, setActiveStep] = useState(1);

  return (
    <div className="timeline-container">
      <div className="timeline-progress">
        {steps.map((step, index) => (
          <div 
            key={step.id} 
            className={`progress-step ${activeStep >= step.id ? 'active' : ''}`}
            onClick={() => setActiveStep(step.id)}
            style={{ '--step-color': step.color }}
          >
            <div className="step-indicator">
              {activeStep > step.id ? '✓' : step.id}
            </div>
            <span className="step-label">{step.title}</span>
            {index < steps.length - 1 && <div className="step-line" />}
          </div>
        ))}
      </div>

      <div className="timeline-content glass-panel">
        <div className="content-icon" style={{ background: `rgba(255,255,255,0.1)`, color: steps[activeStep - 1].color }}>
          {steps[activeStep - 1].icon}
        </div>
        <div className="content-text">
          <h3>{steps[activeStep - 1].title}</h3>
          <p>{steps[activeStep - 1].description}</p>
        </div>
        
        <div className="timeline-nav">
          <button 
            className="secondary-btn" 
            disabled={activeStep === 1}
            onClick={() => setActiveStep(prev => prev - 1)}
          >
            Previous
          </button>
          <button 
            className="primary-btn" 
            disabled={activeStep === steps.length}
            onClick={() => setActiveStep(prev => prev + 1)}
            style={{ background: steps[activeStep - 1].color, color: activeStep === 3 ? '#000' : '#fff' }}
          >
            Next Step
          </button>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
