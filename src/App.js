
import React, { useContext } from "react";
import { ThemeProvider } from "./ThemeProvider";
import { ThemeContext } from "./ThemeContext";
import "./App.css";

const AppContent = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <div className={`app ${theme}`}>
            <h1>{theme === "light" ? "Світла тема" : "Темна тема"}</h1>
            <button onClick={toggleTheme}>Перемкнути тему</button>
        </div>
    );
};

function App() {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    );
}

export default App;
