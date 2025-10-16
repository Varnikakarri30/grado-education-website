import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="btn btn-outline-primary border-0"
      onClick={toggleTheme}
      style={{
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.1rem',
        transition: 'all 0.3s ease',
        backgroundColor: 'var(--bg-primary)',
        border: '1px solid var(--border-color)',
        color: 'var(--text-primary)'
      }}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      onMouseEnter={(e) => {
        e.target.style.backgroundColor = 'var(--accent-primary)';
        e.target.style.color = 'white';
        e.target.style.borderColor = 'var(--accent-primary)';
      }}
      onMouseLeave={(e) => {
        e.target.style.backgroundColor = 'var(--bg-primary)';
        e.target.style.color = 'var(--text-primary)';
        e.target.style.borderColor = 'var(--border-color)';
      }}
    >
      <i className={`fas ${theme === 'light' ? 'fa-moon' : 'fa-sun'}`}></i>
    </button>
  );
};

export default ThemeToggle;
