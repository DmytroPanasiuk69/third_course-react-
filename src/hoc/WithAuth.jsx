import {Navigate} from "react-router-dom";

const WithAuth = (Component) => {
    return(props) => {
        const user = localStorage.getItem("auth");

        return user ? <Component {...props}/> : <Navigate to="/login"/>
    }
}
export default WithAuth;
