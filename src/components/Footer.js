import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../constants/translations';
import './Footer.css';

const Footer = () => {
    const { language } = useLanguage();

    return (
        <footer className="footer">
            {translations.footer[language]}
        </footer>
    );
};

export default Footer;
