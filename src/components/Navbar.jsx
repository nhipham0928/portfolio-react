import { useState } from 'react';
import { Volume2, VolumeX, Sun, Moon, Menu, X } from 'lucide-react';

export default function Navbar({ isLightMode, onToggleTheme, isPlaying, onToggleMusic }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          Reyn
        </a>

        <nav className={`site-nav ${menuOpen ? 'active' : ''}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <div className="nav-controls">
          <button
            id="sound-toggle"
            className={isPlaying ? 'playing' : ''}
            onClick={onToggleMusic}
            aria-label="Toggle sound"
          >
            {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          <button
            id="theme-toggle"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
          >
            {isLightMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            id="menu-toggle"
            className="menu-toggle"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}