import React from 'react';
import {useLanguage} from "../hooks/useLanguage";
import './LanguageSwitcher.css';

const LanguageSwitcher = () => {
    const {language , toggleLanguage} = useLanguage();
        return(
            <button className='language-switcher' onClick={toggleLanguage}>
                {language === 'ua' ? 'EN' : 'UA'}
            </button>
        )
}
export default LanguageSwitcher;
