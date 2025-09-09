import {useNavigate} from "react-router-dom";

export default function Home() {
    const navigate = useNavigate()
    const toLoginPage = () => { navigate("/login")}
    return (
        <div>
            <h1>Home Page</h1>
            <p>Ласкаво просимо до нашого застосунку!</p>
            <button onClick={toLoginPage}>Перейти до входу</button>
        </div>
    )
}
