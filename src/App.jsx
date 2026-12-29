import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { ThemeContext } from "./lib/theme";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Cursor from "./components/Cursor";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import bgmusic from "./assets/bgmusic.aac";

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        className="min-h-screen bg-[#0d3524] text-slate-900 transition-colors duration-500 dark:bg-black dark:text-white dark:[background-image:none]"
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

function MainPage({ musicRef, musicPlaying }) {
  return (
    <>
      <Navbar />
      <Home musicRef={musicRef} playing={musicPlaying} />
      <About />
      <Projects />
      <Footer />
    </>
  );
}

export default function App() {
  // Preloader ka shutter khulne tak page load nahi hota
  const [ready, setReady] = useState(false);
  const [musicRef] = useState(() => {
    if (typeof Audio === "undefined") return { current: null };
    const audio = new Audio(bgmusic);
    audio.loop = true;
    audio.volume = 0.4;
    return { current: audio };
  });
  const [musicPlaying, setMusicPlaying] = useState(false);

  useEffect(() => {
    const audio = musicRef.current;
    if (!audio) return;

    const handlePlay = () => setMusicPlaying(true);
    const handlePause = () => setMusicPlaying(false);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, [musicRef]);

  return (
    <BrowserRouter>
      <ThemeProvider>
        <Preloader onReveal={setReady} musicRef={musicRef} />
        <Cursor>
          {ready && (
            <Routes>
              <Route
                path="/"
                element={
                  <MainPage
                    musicRef={musicRef}
                    musicPlaying={musicPlaying}
                  />
                }
              />
            </Routes>
          )}
        </Cursor>
      </ThemeProvider>
    </BrowserRouter>
  );
}