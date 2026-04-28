import { Vote, Menu, X, User, History as HistoryIcon, LogOut, LogIn } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Header.css';

const Header = ({ activeTab, setActiveTab, openAuth }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'process', label: 'Election Process' },
    { id: 'learn', label: 'Flashcards' },
    { id: 'quiz', label: 'Quiz' },
    { id: 'tests', label: 'Tests' },
  ];

  if (user) {
    navItems.push({ id: 'history', label: 'History' });
  }

  const handleNavClick = (id) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    if (activeTab === 'history') {
      setActiveTab('home');
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header glass-panel">
      <div className="header-container">
        <div className="logo" onClick={() => handleNavClick('home')}>
          <div className="logo-icon">
            <Vote size={24} color="#FF9933" />
          </div>
          <span className="logo-text gradient-text">India<span className="logo-elects">Elects</span></span>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.id} className="nav-item">
                <button
                  className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                  {activeTab === item.id && <span className="active-indicator" />}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          {user ? (
            <div className="user-profile">
              <span className="user-email">{user.email.split('@')[0]}</span>
              <button className="auth-action-btn logout" onClick={handleLogout} title="Logout">
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button className="auth-action-btn login" onClick={openAuth}>
              <LogIn size={20} />
              <span>Login</span>
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>


      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <nav className="mobile-nav animate-fade-in">
          <ul className="mobile-nav-list">
            {navItems.map((item) => (
              <li key={item.id} className="mobile-nav-item">
                <button
                  className={`mobile-nav-btn ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
            {user ? (
              <li className="mobile-nav-item">
                <button className="mobile-nav-btn logout" onClick={handleLogout}>
                  <LogOut size={20} style={{ marginRight: '8px' }} /> Logout
                </button>
              </li>
            ) : (
              <li className="mobile-nav-item">
                <button className="mobile-nav-btn login" onClick={() => { openAuth(); setIsMobileMenuOpen(false); }}>
                  <LogIn size={20} style={{ marginRight: '8px' }} /> Login / Sign Up
                </button>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
