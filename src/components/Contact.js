import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../constants/translations';

const Contact = () => {
    const { language } = useLanguage();

    return (
        <div className="contact">
            <p>{translations.contact[language]}</p>
        </div>
    );
};

export default Contact;
