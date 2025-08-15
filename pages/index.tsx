import { useState } from "react";

export default function Home() {
  const [message] = useState("Bienvenue sur la page de réservation de billard !");

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>🎱 Réservation Billard</h1>
      <p>{message}</p>
      <p>Si vous voyez ce message, l'application fonctionne.</p>
    </div>
  );
}