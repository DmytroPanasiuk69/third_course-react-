import React from 'react';
import {useLanguage} from "../hooks/useLanguage";
import {translations} from "../constants/translations";

const Greeting = () => {
    const {language} = useLanguage();

        return(
            <div>
                <h1>{translations.hello[language]}</h1>
                <p>{translations.welcome[language]}</p>
            </div>
        )
}
export default Greeting;