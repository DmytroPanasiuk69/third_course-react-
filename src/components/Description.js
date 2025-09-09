import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../constants/translations';

const Description = () => {
    const { language } = useLanguage();

    return (
        <div className="description">
            <p>{translations.description[language]}</p>
        </div>
    );
};

export default Description;
