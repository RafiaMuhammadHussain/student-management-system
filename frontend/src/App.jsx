import { useState } from "react";
import { getUser, logout } from "./api";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {
  const [user, setUser] = useState(getUser());
  const [page, setPage] = useState("login");

  function handleLogout() {
    logout();
    setUser(null);
    setPage("login");
  }

  // Logged in: show the dashboard
  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  // Not logged in: show signup or login
  if (page === "signup") {
    return <Signup onSuccess={setUser} goToLogin={() => setPage("login")} />;
  }

  return <Login onSuccess={setUser} goToSignup={() => setPage("signup")} />;
}

export default App;