import { useState, useEffect, useRef } from "react";
import podaci from "../data/fokuskoData.json";

export default function IgraDva({ onTocno }) {
  const [karte, setKarte] = useState([]);
  const [odabrane, setOdabrane] = useState([]);
  const [spojene, setSpojene] = useState([]);
  const [blokirajKlik, setBlokirajKlik] = useState(false);
  const [greskaId, setGreskaId] = useState([]);

  const trenutniAudioRef = useRef(null);

  useEffect(() => {
    generirajMemoryMrežu();
    return () => zaustaviAudio();
  }, []);

  const zaustaviAudio = () => {
    if (trenutniAudioRef.current) {
      trenutniAudioRef.current.pause();
    }
  };

  const reproducirajZvuk = (putanja) => {
    zaustaviAudio();
    trenutniAudioRef.current = new Audio(putanja);
    trenutniAudioRef.current
      .play()
      .catch((err) => console.log("Audio error:", err));
  };

  const generirajMemoryMrežu = () => {
    const listaSlova = podaci.igra1.dostupnaslova;

    const izabranaSlova = [];
    while (izabranaSlova.length < 3) {
      const nasumicno =
        listaSlova[Math.floor(Math.random() * listaSlova.length)];
      if (!izabranaSlova.includes(nasumicno)) {
        izabranaSlova.push(nasumicno);
      }
    }

    // 2. Za svako slovo radimo jednu tekstualnu i jednu zvučnu karticu
    const špil = [];
    izabranaSlova.forEach((slovo, indeks) => {
      // Tekstualna kartica
      špil.push({
        id: `tekst-${slovo}-${indeks}`,
        vrijednost: slovo,
        tip: "tekst",
      });
      // Zvučna kartica
      špil.push({
        id: `zvuk-${slovo}-${indeks}`,
        vrijednost: slovo,
        tip: "zvuk",
      });
    });

    // 3. Nasumično promiješaj karte za mrežu 2x3
    setKarte(špil.sort(() => Math.random() - 0.5));
    setOdabrane([]);
    setSpojene([]);
  };

  const rukujKlikom = (karta) => {
    if (blokirajKlik) return;
    if (odabrane.some((o) => o.id === karta.id)) return; // Već kliknuta karta
    if (spojene.includes(karta.vrijednost)) return; // Već pogođen par

    // Ako je kartica zvučna, odmah pusti njezino slovo
    if (karta.tip === "zvuk") {
      reproducirajZvuk(`/audio/slova/${karta.vrijednost}.mp3`);
    }

    const noveOdabrane = [...odabrane, karta];
    setOdabrane(noveOdabrane);

    // Ako su odabrane dvije kartice, provjeri ih
    if (noveOdabrane.length === 2) {
      setBlokirajKlik(true);
      provjeriPar(noveOdabrane);
    }
  };

  const provjeriPar = (par) => {
    const [prva, druga] = par;

    // Točno
    if (prva.vrijednost === druga.vrijednost && prva.tip !== druga.tip) {
      setTimeout(() => {
        reproducirajZvuk("/audio/tocno.mp3");
        setSpojene((prethodno) => [...prethodno, prva.vrijednost]);
        setOdabrane([]);
        setBlokirajKlik(false);

        // Ako su spojena sva 3 para , igra je gotova
        if (spojene.length + 1 === 3) {
          setTimeout(() => {
            onTocno();
          }, 1200);
        }
      }, 500);
    } else {
      // Netočno: Bljesni crveno, pusti zvuk greške i okreni natrag
      setTimeout(() => {
        reproducirajZvuk("/audio/netocno.mp3");
        setGreskaId([prva.id, druga.id]);

        setTimeout(() => {
          setOdabrane([]);
          setGreskaId([]);
          setBlokirajKlik(false);
        }, 1000);
      }, 500);
    }
  };

  return (
    <div className="text-center flex flex-col items-center gap-8 w-full max-w-4xl px-4">
      <h2 className="text-4xl font-bold tracking-dyslexia text-blue-950 bg-white/80 px-8 py-4 rounded-2xl shadow-xs">
        Pronađi par: Slovo i njegov Zvuk! 🧩
      </h2>

      {/* Mreža 2 reda x 3 stupca */}
      <div className="grid grid-cols-3 grid-rows-2 gap-6 w-full max-w-2xl aspect-video px-4">
        {karte.map((karta) => {
          const jeOtkrivena =
            odabrane.some((o) => o.id === karta.id) ||
            spojene.includes(karta.vrijednost);
          const jeGreska = greskaId.includes(karta.id);
          const jeSporena = spojene.includes(karta.vrijednost);

          let klasaKartice = "bg-blue-600 border-blue-700 text-transparent"; // Zatvorena karta

          if (jeOtkrivena) {
            if (jeSporena) {
              klasaKartice =
                "bg-green-500 border-green-600 text-white scale-95"; // Točan par
            } else if (jeGreska) {
              klasaKartice =
                "bg-red-500 border-red-600 text-white shake-animation"; // Krivi par
            } else {
              klasaKartice = "bg-white border-blue-300 text-blue-900"; // Otvorena karta (gleda se)
            }
          }

          return (
            <button
              key={karta.id}
              onClick={() => rukujKlikom(karta)}
              className={`border-4 rounded-2xl shadow-md text-6xl md:text-7xl font-bold flex items-center justify-center transition-all duration-200 cursor-pointer ${klasaKartice}`}
            >
              {jeOtkrivena
                ? karta.tip === "tekst"
                  ? karta.vrijednost
                  : "🔊"
                : "❓"}
            </button>
          );
        })}
      </div>
    </div>
  );
}
