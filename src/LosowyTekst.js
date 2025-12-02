import React from "react";

export default function LosowyTekst({ lista }) {
  const tekst = lista[Math.floor(Math.random() * lista.length)];

  return (
    <div
      className="mt-3 p-3 text-center"
      style={{ background: "#003300", borderRadius: "10px", color: "#e8eccc" }}
    >
      {tekst}
    </div>
  );
}
