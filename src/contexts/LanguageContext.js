import {createContext, useState} from "react";

export const LanguageContext = createContext();

export const LanguageProvider = ({children}) => {
    const [language, setLanguage] = useState('ua');

    const toggleLanguage = () => {
        setLanguage(prev => (prev === 'ua'? 'en' : 'ua'));
    };

    return (
        <LanguageContext.Provider value={{language, toggleLanguage}}>
            {children}
        </LanguageContext.Provider>
    )
};
