import ThemeToggle from '../ThemeToggle/ThemeToggle.jsx';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__logo">◈</span>
        <div>
          <h1 className="header__title">Nova</h1>
          <p className="header__subtitle">Control Dashboard</p>
        </div>
      </div>
      <ThemeToggle />
    </header>
  );
}

export default Header;
