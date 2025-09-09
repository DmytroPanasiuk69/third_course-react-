
import './App.css';
import WithAuth from "./hoc/WithAuth";
import Profile from "./pages/Profile";
import { Link, Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";

function App() {
  const ProtectedProfile = WithAuth(Profile)
  return (
      <Router>
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/">Home</Link> | <Link to="/profile">Profile</Link> |{" "}
          <Link to="/login">Login</Link>
        </nav>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<ProtectedProfile />} />
            <Route path="/login" element={<Login />} />
          </Routes>
      </Router>
  );
}

export default App;
