import React, { useState } from 'react';
import Home from './components/Home';
import BgRemover from './components/BgRemover';
import PassportMaker from './components/PassportMaker';
import './index.css';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const navigateTo = (view) => setCurrentView(view);

  return (
    <>
      {currentView === 'home' && <Home onNavigate={navigateTo} />}
      {currentView === 'magic' && (
        <>
          <header className="header">
            <button className="back-btn" onClick={() => navigateTo('home')}>&larr; Back</button>
            <h1>Background Remover</h1>
            <p>100% Client-Side. Fast, Private & Free.</p>
          </header>
          <main className="main-content">
            <BgRemover />
          </main>
        </>
      )}
      {currentView === 'passport' && (
        <>
          <header className="header">
            <button className="back-btn" onClick={() => navigateTo('home')}>&larr; Back</button>
            <h1>Passport Photo Maker</h1>
          </header>
          <main className="main-content">
            <PassportMaker />
          </main>
        </>
      )}
    </>
  );
}

export default App;
