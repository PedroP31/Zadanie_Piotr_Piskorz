import React from "react";

export default function Powitanie() {
  const imie = localStorage.getItem("imie");

  const zapytaj = () => {
    const wpis = prompt("Jak masz na imię?");
    if (wpis) {
      localStorage.setItem("imie", wpis);
      window.location.reload();
    }
  };

  return (
    <div className="text-center mt-3">
      {!imie && (
        <button className="btn btn-success" onClick={zapytaj}>
          Podaj imię
        </button>
      )}
      {imie && <h4 style={{ color: "#6b7a4a" }}>Witaj {imie}!</h4>}
    </div>
  );
}
