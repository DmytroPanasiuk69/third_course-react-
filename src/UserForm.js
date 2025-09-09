import {useState} from "react";

function UserForm({defaultName='' , defaultAge='', textColor='green'}){
    const [name, setName] = useState(defaultName)
    const [age, setAge] = useState(defaultAge)

    const [submittedName, setSubmittedName] = useState('')
    const [submittedAge, setSubmittedAge] = useState('')

    const [error, setError] = useState("");

    const handleSubmit = () => {
        if (name.trim() === '' && age === '') {
            setError("Дані не введено");
            return;
        }
        else if (name.trim() === '') {
            setError("Імʼя не введено");
            return;
        }
        else if (age === '' || isNaN(age)) {
            setError("Вік має бути числом");
            return;
        }

        setError('');
        setSubmittedName(name);
        setSubmittedAge(age);
    };

    return (
        <div>
            <h2>форма користувача</h2>

            <div>
                <label htmlFor>
                    імʼя: {}
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </label>
            </div>
            <div>
                <label htmlFor>
                    Вік: {}
                    <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                    />
                </label>
            </div>
            <div>
                <button  onClick={handleSubmit} style={{ marginTop: "10px" }} >Зберегти</button>
            </div>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {submittedName && submittedAge && (
            <div style={{ color: textColor, marginTop: "10px" }}>
                <p>Ім’я: {submittedName}</p>
                <p>Вік: {submittedAge}</p>
            </div>
                )}
        </div>
    );
}
export default UserForm;
