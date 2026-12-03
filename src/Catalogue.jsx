import { useState, useEffect } from "react";
import CarteMateriel from "./CarteMateriel";
import React from "react";

const source = "/materiels.json";

export default function Catalogue() {
  // À compléter : chargement des données, recherche et affichage des cartes.
  const [materiel, setMateriel] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLOading] = useState(true);

  useEffect(() => {
    fetch(source)
      .then((responce) => {
        if (!responce.ok) {
          throw new Error("error");
        }
        return responce.json();
      })
      .then((data) => {
        setMateriel(data);
        setLOading(false);
        console.log(data);
      })
      .catch((err) => {
        setError(true);
        setLOading(false);
      });
  }, []);

  if (loading) {
    <p>Chargement ...</p>;
  }
  if (error) {
    <p>Impossible de charger le matériel</p>;
  }
  return (
    <section aria-label="Catalogue">
      {/* <p>Catalogue à compléter. Source fournie : {materiel.length}</p> */}
      {materiel.map((card) => (
        <CarteMateriel key ={card.id} materiel={card} />
      ))}
    </section>
  );
}
