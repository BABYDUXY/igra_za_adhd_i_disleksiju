import { useEffect, useState, useRef } from "react";
import podaci from "../data/fokuskoData.json";

export default function IgraJedan({ onTocno }) {
  const [trenutnoSlovo, setTrenutnoSlovo] = useState("");
  const [opcije, setOpcije] = useState([]);
  const [kliknutoSlovo, setKliknutoSlovo] = useState(null);
  const [statusOdgovora, setStatusOdgovora] = useState(null);

  const trenutniAudioRef = useRef(null);

  // Pri prvom pokretanju komponente generiraj zadatak
  useEffect(() => {
    generirajNoviZadatak();

    return () => {
      zaustaviTrenutniAudio();
    };
  }, []);

  const generirajNoviZadatak = () => {
    const listaSlova = podaci.igra1.dostupnaslova;
    const abeceda = podaci.igra1.cijelaAbeceda;

    // 1. Točno slovo biramo iz 14 snimljenih
    const točno = listaSlova[Math.floor(Math.random() * listaSlova.length)];
    setTrenutnoSlovo(točno);

    // 2. Kriva slova biramo iz cijele abecede
    const dostupnaKrivaSlova = abeceda.filter((s) => s !== točno);
    const krivaSlova = [];
    while (krivaSlova.length < 2) {
      const nasumicnoKrivo =
        dostupnaKrivaSlova[
          Math.floor(Math.random() * dostupnaKrivaSlova.length)
        ];
      if (!krivaSlova.includes(nasumicnoKrivo)) {
        krivaSlova.push(nasumicnoKrivo);
      }
    }

    const sveOpcije = [točno, ...krivaSlova].sort(() => Math.random() - 0.5);
    setOpcije(sveOpcije);

    setKliknutoSlovo(null);
    setStatusOdgovora(null);

    setTimeout(() => {
      pokreniModularnuUputu(točno);
    }, 400);
  };

  const zaustaviTrenutniAudio = () => {
    if (trenutniAudioRef.current) {
      trenutniAudioRef.current.pause();
      trenutniAudioRef.current.onended = null;
    }
  };

  const pokreniModularnuUputu = (slovo) => {
    zaustaviTrenutniAudio();

    const uvodniAudio = new Audio("/audio/odaberi_slijedece.mp3");
    trenutniAudioRef.current = uvodniAudio;
    uvodniAudio.play().catch((err) => console.log("Audio error:", err));

    uvodniAudio.onended = () => {
      const slovoAudio = new Audio(`/audio/slova/${slovo}.mp3`);
      trenutniAudioRef.current = slovoAudio;
      slovoAudio.play().catch((err) => console.log("Audio error:", err));
    };
  };

  const provjeriOdgovor = (odabranoSlovo) => {
    if (kliknutoSlovo !== null) return;

    zaustaviTrenutniAudio();
    setKliknutoSlovo(odabranoSlovo);

    if (odabranoSlovo === trenutnoSlovo) {
      setStatusOdgovora("tocno");
      const zvučniEfekt = new Audio("/audio/tocno.mp3");
      zvučniEfekt.play().catch((err) => console.log(err));

      setTimeout(() => {
        onTocno();
      }, 1500);
    } else {
      setStatusOdgovora("netocno");
      const zvučniEfekt = new Audio("/audio/netocno.mp3");
      zvučniEfekt.play().catch((err) => console.log(err));

      setTimeout(() => {
        generirajNoviZadatak();
      }, 1200);
    }
  };

  return (
    <div className="text-center flex flex-col items-center gap-12 w-full max-w-4xl px-4">
      <button
        onClick={() => pokreniModularnuUputu(trenutnoSlovo)}
        className="w-32 h-32 bg-white rounded-full shadow-lg text-6xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center border-4 border-blue-200 cursor-pointer animate-pulse"
        aria-label="Poslušaj zadatak ponovno"
      >
        🔊
      </button>

      <h2 className="text-4xl md:text-5xl font-bold tracking-dyslexia text-blue-950 bg-white/80 px-8 py-4 rounded-2xl shadow-xs">
        Koje slovo čuješ?
      </h2>

      <div className="grid grid-cols-3 gap-6 md:gap-10 w-full px-4">
        {opcije.map((slovo) => {
          let klasaBoje =
            "bg-white text-blue-900 border-transparent hover:bg-gray-50";

          if (kliknutoSlovo === slovo) {
            if (statusOdgovora === "tocno") {
              klasaBoje = "bg-green-500 text-white border-green-600 scale-95";
            } else if (statusOdgovora === "netocno") {
              klasaBoje =
                "bg-red-500 text-white border-red-600 shake-animation";
            }
          }

          return (
            <button
              key={slovo}
              onClick={() => provjeriOdgovor(slovo)}
              className={`aspect-square text-7xl md:text-9xl font-bold rounded-3xl shadow-lg border-4 transition-all flex items-center justify-center cursor-pointer ${klasaBoje}`}
            >
              {slovo}
            </button>
          );
        })}
      </div>
    </div>
  );
}
