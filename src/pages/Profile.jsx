import {useNavigate} from "react-router-dom";

export default function Profile(){
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('auth'))

    const handleLogout = () => {
        localStorage.removeItem('auth');
        navigate('/login')
    };

    return (
        <div>
            <h1>Profile Page</h1>
            <h3>Вітаю, {user.name}</h3>
            <p>Імʼя: {user?.name}</p>
            <p>Email: {user?.email}</p>
            <p>Пароль: {user?.password}</p>
            <button onClick={handleLogout}>Вийти</button>
        </div>
    )
}
