import { useState } from "react";

const Home = ({ user, logout, tweets, onAddTweet }) => {
  const [tweetText, setTweetText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!tweetText.trim()) return;
    onAddTweet(tweetText);
    setTweetText("");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "550px", margin: "0 auto", fontFamily: "serif" }}>
      
      {/* Título Estilo Zelda */}
      <div style={{ textAlign: "center", margin: "20px 0 30px 0" }}>
        <h1 style={{ color: "#d4af37", fontSize: "2.5em", margin: 0, textShadow: "2px 2px #000", letterSpacing: "3px" }}>
          TABLÓN DE ANUNCIOS
        </h1>
        <div style={{ color: "#00ffcc", fontSize: "0.9em", letterSpacing: "4px" }}>REINO DE HYRULE</div>
      </div>
      
      {user ? (
        <div style={{ marginBottom: "30px", padding: "20px", background: "#2e261d", border: "3px solid #8B5A2B", borderRadius: "8px", boxShadow: "inset 0 0 10px #000" }}>
          <p style={{ margin: "0 0 15px 0", fontSize: "1.2em" }}>👋 Saludos, <strong style={{ color: "#00ffcc" }}>@{user.username}</strong></p>
          <button onClick={logout} style={{ padding: "5px 12px", background: "#7a2222", color: "#fff", border: "1px solid #d4af37", borderRadius: "4px", cursor: "pointer", fontSize: "0.85em" }}>
            Abandonar Campamento
          </button>

          {/* Formulario de Posteo */}
          <form onSubmit={handleSubmit} style={{ marginTop: "25px" }}>
            <label style={{ display: "block", marginBottom: "8px", color: "#d4af37", fontWeight: "bold" }}>📜 Redactar un nuevo decreto o rumor:</label>
            <textarea
              placeholder="¿Qué acaece en las tierras de Hyrule?..."
              value={tweetText}
              onChange={(e) => setTweetText(e.target.value)}
              rows="3"
              style={{ width: "100%", padding: "12px", borderRadius: "4px", border: "2px solid #5c4033", background: "#f4eedb", color: "#2e261d", fontSize: "1.05em", resize: "none", boxSizing: "border-box", fontFamily: "sans-serif" }}
            />
            <button type="submit" style={{ marginTop: "12px", padding: "10px 20px", background: "#3b5360", color: "#00ffcc", border: "2px solid #00ffcc", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px" }}>
              Clavar en el Tablón 📌
            </button>
          </form>
        </div>
      ) : (
        <p style={{ textAlign: "center", color: "#aaa", fontStyle: "italic" }}>Debes registrar tu nombre en el campamento para dejar mensajes en el tablón.</p>
      )}

      {/* Línea de tiempo como listón de misiones */}
      <h3 style={{ borderBottom: "2px solid #d4af37", paddingBottom: "5px", color: "#d4af37", letterSpacing: "1px" }}>📜 Crónicas y Encargos Recientes</h3>
      
      {tweets.length === 0 ? (
        <p style={{ color: "#888", textAlign: "center", fontStyle: "italic", marginTop: "30px" }}>El tablón está vacío... la paz reina en el territorio.</p>
      ) : (
        <div>
          {tweets.map((tweet) => (
            <div key={tweet.id} style={{ 
              background: "#e8dcbe", // Color pergamino viejo
              color: "#332211", // Letras marrón oscuro
              padding: "20px", 
              marginBottom: "20px", 
              borderRadius: "2px", 
              borderLeft: "8px solid #8B5A2B",
              borderTop: "1px solid #d4af37",
              borderRight: "1px solid #8B5A2B",
              borderBottom: "3px solid #5c4033",
              boxShadow: "3px 5px 10px rgba(0,0,0,0.6)",
              position: "relative"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9em", borderBottom: "1px dashed #8B5A2B", paddingBottom: "5px", marginBottom: "10px", fontWeight: "bold" }}>
                <span style={{ color: "#2b533a" }}>👤 @{tweet.username}</span>
                <span style={{ color: "#665544" }}>⏳ {tweet.date}</span>
              </div>
              <p style={{ margin: 0, fontSize: "1.15em", lineHeight: "1.4", whiteSpace: "pre-wrap", fontFamily: "serif" }}>
                {tweet.text}
              </p>
              {/* Detalle decorativo simulando un clavo */}
              <div style={{ position: "absolute", top: "-5px", left: "48%", width: "10px", height: "10px", background: "#777", borderRadius: "50%", border: "1px solid #333", boxShadow: "1px 1px 2px #000" }}></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;