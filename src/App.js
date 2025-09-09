import React from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import Greeting from './components/Greeting';
import LanguageSwitcher from './components/LanguageSwitcher';
import Description from './components/Description';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
    return (
        <LanguageProvider>
            <div className="app">
                <header className="app-header">
                    <LanguageSwitcher />
                    <Greeting />
                </header>
                <main>
                    <Description />
                    <Contact />
                </main>
                <Footer />
            </div>
        </LanguageProvider>
    );
}

export default App;
