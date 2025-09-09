import {useNavigate} from "react-router-dom";
import {useState} from "react";

export default function Login() {
    const navigate = useNavigate();
    const [name, setName] = useState();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState()
    const handleLogin = () => {
        const user  = {
            name,
            email,
            password,
        }

        localStorage.setItem("auth", JSON.stringify(user));

        navigate("/profile");
    }
    return (
        <div>
            <h1>Login page</h1>
            <form>
                <label>
                    Імʼя
                    <input
                        type="text"
                        placeholder="Введіть імʼя"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </label>
                <label>
                    Email
                    <input
                        type="text"
                        placeholder="Введіть Пошту"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </label>
                <label>
                    Пароль
                    <input
                        type="password"
                        placeholder="Введіть пароль"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </label>
            </form>
            <button onClick={handleLogin}>Увійти</button>
        </div>
    )
}
