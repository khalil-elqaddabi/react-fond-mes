import React from "react";
export default function CarteMateriel({ materiel }) {
  return (
    <div>
      <p>name : {materiel.nom}</p>
      <p>namw : {materiel.categorie}</p>
    </div>
  );
}
