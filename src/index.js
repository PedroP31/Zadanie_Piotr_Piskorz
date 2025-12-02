import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import Naglowek from "./Naglowek";
import Powitanie from "./Powitanie";
import LosowyTekst from "./LosowyTekst";
import KartyCzolgow from "./KartyCzolgow";

function Aplikacja() {
  const czolgi = [
    ["50TP prototyp", "Ciężki polski czołg"],
    ["60TP Lewandowskiego", "Superciężki polski czołg"],
    ["14TP", "Lekki polski czołg zwiadowczy"],
    ["7TP", "Klasyk polskiej broni pancernej"],
    ["CS-63", "Dynamiczny polski czołg średni"],
  ];

  const ciekawostki = [
    "W World of Tanks polska linia czołgów została dodana w 2019 roku!",
    "CS-63 jako jedyny czołg w grze ma system turbo-doładowania silnika.",
    "60TP ma jedno z najmocniejszych dział na swoim poziomie.",
  ];

  const query = prompt("Wpisz szukany czołg lub pozostaw puste:") || "";
  const wynik = czolgi.filter((c) =>
    c[0].toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      style={{
        fontFamily: "Comic Sans MS",
        padding: "20px",
        minHeight: "100vh",
        color: "#d4d7c3",
      }}
    >
      <Naglowek />

      <div className="row mt-4">
        {wynik.map(([tytul, opis], i) => (
          <KartyCzolgow key={i} tytul={tytul} opis={opis} />
        ))}
      </div>

      <LosowyTekst lista={ciekawostki} />
      <Powitanie />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Aplikacja />);
