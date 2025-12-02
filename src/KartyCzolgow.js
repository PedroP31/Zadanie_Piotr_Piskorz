import React from "react";

export default function KartyCzolgow({ tytul, opis }) {
  return (
    <div className="col-md-4 mb-3">
      <div
        style={{
          background: "#003300",
          padding: "15px",
          borderRadius: "20px",
          border: "3px solid #6b7a4a",
          color: "#e8eccc",
        }}
      >
        <h5>{tytul}</h5>
        <p>{opis}</p>
      </div>
    </div>
  );
}
