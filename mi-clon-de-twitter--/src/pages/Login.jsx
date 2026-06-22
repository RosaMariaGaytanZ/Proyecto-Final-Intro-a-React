import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    onLogin(username);
    navigate("/");
  };

  return (
    <div style={{ padding: "40px 20px", maxWidth: "320px", margin: "50px auto", background: "#2e261d", border: "4px solid #8B5A2B", borderRadius: "10px", boxShadow: "0px 0px 15px rgba(0,0,0,0.8)", textAlign: "center" }}>
      <h2 style={{ color: "#d4af37", fontFamily: "serif", letterSpacing: "1px", marginBottom: "20px" }}>🔺 Identifícate, Viajero</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre o Apodo..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "15px", boxSizing: "border-box", background: "#f4eedb", border: "2px solid #5c4033", color: "#2e261d", fontWeight: "bold", borderRadius: "4px" }}
        />
        <button type="submit" style={{ width: "100%", padding: "10px", background: "#4a5d4e", color: "#fff", border: "2px solid #d4af37", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", fontSize: "1.1em", textTransform: "uppercase" }}>
          Entrar al Reino
        </button>
      </form>
    </div>
  );
};

export default Login;