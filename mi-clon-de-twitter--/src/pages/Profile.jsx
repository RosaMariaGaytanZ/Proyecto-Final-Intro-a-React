const Profile = ({ user, tweets }) => {
  const userTweets = tweets.filter(tweet => tweet.username === user.username);

  return (
    <div style={{ padding: "20px", maxWidth: "550px", margin: "0 auto", fontFamily: "serif" }}>
      <div style={{ textAlign: "center", margin: "20px 0" }}>
        <h2 style={{ color: "#d4af37", fontSize: "2.2em", margin: 0 }}>🛡️ ALFORJA DEL VIAJERO</h2>
      </div>

      <div style={{ padding: "20px", background: "#2e261d", border: "3px dashed #d4af37", borderRadius: "4px", marginBottom: "30px", textAlign: "center" }}>
        <p style={{ fontSize: "1.3em", margin: 0 }}>
          Propietario: <strong style={{ color: "#00ffcc" }}>@{user.username}</strong>
        </p>
        <span style={{ fontSize: "0.85em", color: "#aaa" }}>Rango: Explorador de Hyrule</span>
      </div>
      
      <h3 style={{ borderBottom: "2px solid #d4af37", paddingBottom: "5px", color: "#d4af37" }}>📋 Mis Edictos Publicados ({userTweets.length})</h3>
      
      {userTweets.length === 0 ? (
        <p style={{ color: "#888", textAlign: "center", fontStyle: "italic" }}>Aún no has colgado ninguna proclama en el tablón.</p>
      ) : (
        <div>
          {userTweets.map((tweet) => (
            <div key={tweet.id} style={{ 
              background: "#e8dcbe", 
              color: "#332211", 
              padding: "20px", 
              marginBottom: "15px", 
              borderLeft: "8px solid #3b5360", // Color diferente para distinguir que son tuyos
              borderBottom: "3px solid #5c4033",
              boxShadow: "3px 5px 10px rgba(0,0,0,0.6)"
            }}>
              <div style={{ fontSize: "0.85em", color: "#665544", borderBottom: "1px dashed #8B5A2B", paddingBottom: "5px", marginBottom: "10px" }}>
                ⏳ {tweet.date}
              </div>
              <p style={{ margin: 0, fontSize: "1.15em", whiteSpace: "pre-wrap" }}>{tweet.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Profile;