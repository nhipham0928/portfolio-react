import { useState, useEffect, useRef, useCallback } from 'react';
import CelestialCanvas from './components/CelestialCanvas';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLightMode, setIsLightMode] = useState(
    () => localStorage.getItem('theme') === 'light'
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle('light-mode', isLightMode);
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
  }, [isLightMode]);

  const toggleTheme = () => setIsLightMode((prev) => !prev);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.3;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch((err) => console.log('Trình duyệt chặn phát âm thanh:', err));
  }, []);

  const stopMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
  }, []);

  const toggleMusic = () => {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  };

  return (
    <>
      <CelestialCanvas isLightMode={isLightMode} />

      <Navbar
        isLightMode={isLightMode}
        onToggleTheme={toggleTheme}
        isPlaying={isPlaying}
        onToggleMusic={toggleMusic}
      />

      <main className="container">
        <Home />
        <About
          isPlaying={isPlaying}
          onStartMusic={startMusic}
          onStopMusic={stopMusic}
        />
        <Projects />
        <Contact />
      </main>

      <audio ref={audioRef} id="background-music" loop preload="auto">
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      <Footer />
    </>
  );
}