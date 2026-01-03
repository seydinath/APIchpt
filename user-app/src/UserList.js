import React, { useState, useEffect } from "react";
import axios from "axios";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Récupération des données avec useEffect
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Impossible de charger les utilisateurs. Réessayez plus tard.");
        console.error("Erreur lors de la récupération des utilisateurs :", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="info-banner">Chargement des utilisateurs…</div>;
  }

  if (error) {
    return <div className="info-banner error">{error}</div>;
  }

  return (
    <div className="user-list">
      <div className="user-grid">
        {listOfUser.map((user) => (
          <article className="user-card" key={user.id}>
            <div className="user-head">
              <div className="avatar" aria-hidden="true">
                {user.name
                  .split(" ")
                  .map((chunk) => chunk[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div>
                <h3>{user.name}</h3>
                <p className="muted">{user.email}</p>
              </div>
            </div>
            <dl className="user-meta">
              <div>
                <dt>Entreprise</dt>
                <dd>{user.company?.name}</dd>
              </div>
              <div>
                <dt>Ville</dt>
                <dd>{user.address?.city}</dd>
              </div>
              <div>
                <dt>Téléphone</dt>
                <dd>{user.phone}</dd>
              </div>
              <div>
                <dt>Site</dt>
                <dd>{user.website}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}

export default UserList;