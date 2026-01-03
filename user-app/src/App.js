import React from "react";
import UserList from "./UserList";
import "./App.css";

function App() {
  return (
    <div className="app-shell">
      <header className="hero">
        <div className="eyebrow">API Demo · jsonplaceholder</div>
        <h1>Annuaire des utilisateurs</h1>
        <p className="lede">
          Récupération des données via axios et affichage dynamique avec les hooks
          React. Suivez les utilisateurs fictifs de l’API pour valider votre flux.
        </p>
        <div className="hero-actions">
          <span className="pill">React 19</span>
          <span className="pill">Axios</span>
          <span className="pill">useEffect · useState</span>
        </div>
      </header>

      <main className="content">
        <section className="panel">
          <div className="panel-head">
            <div>
              <p className="subtle">Données en temps réel</p>
              <h2>Liste des utilisateurs</h2>
            </div>
            <div className="pill pill-soft">Source: jsonplaceholder</div>
          </div>
          <UserList />
        </section>
      </main>
    </div>
  );
}

export default App;