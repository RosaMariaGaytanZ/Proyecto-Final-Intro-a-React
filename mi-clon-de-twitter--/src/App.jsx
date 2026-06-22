import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Login from "./pages/Login";

const App = () => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [tweets, setTweets] = useState(() => {
    const storedTweets = localStorage.getItem("tweets");
    return storedTweets ? JSON.parse(storedTweets) : [];
  });

  useEffect(() => {
    localStorage.setItem("tweets", JSON.stringify(tweets));
  }, [tweets]);

  const login = (username) => {
    const userData = { username };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const addTweet = (text) => {
    const newTweet = {
      id: Date.now(),
      username: user ? user.username : "Viajero",
      text: text,
      date: new Date().toLocaleString()
    };
    setTweets([newTweet, ...tweets]);
  };

  return (
    <Router>
      {/* Barra de navegación estilo Menú de Hyrule */}
      <nav style={{ 
        padding: "15px", 
        borderBottom: "3px double #d4af37", 
        background: "#111810", 
        textAlign: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.5)"
      }}>
        <Link to="/" style={{ marginRight: "30px", textDecoration: "none", color: "#00ffcc", fontWeight: "bold", letterSpacing: "2px", textTransform: "uppercase" }}>
          ⚔️ Tablón
        </Link>
        <Link to="/profile" style={{ textDecoration: "none", color: "#00ffcc", fontWeight: "bold", letterSpacing: "2px", textTransform: "uppercase" }}>
          🛡️ Alforja
        </Link>
      </nav>

      <div style={{ backgroundColor: "#1a1f16", minHeight: "100vh", color: "#f4eedb", paddingBottom: "50px" }}>
        <Routes>
          <Route path="/login" element={<Login onLogin={login} />} />
          <Route path="/" element={<Home user={user} logout={logout} tweets={tweets} onAddTweet={addTweet} />} />
          <Route path="/profile" element={user ? <Profile user={user} tweets={tweets} /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;