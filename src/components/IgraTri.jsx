import { useState, useEffect, useRef } from "react";

export default function IgraTri({ onTocno }) {
  const [stanjeZadatka, setStanjeZadatka] = useState("cekanje");
  const [odreagirao, setOdreagirao] = useState(false);
  const [bodovi, setBodovi] = useState(0);
  const [poruka, setPoruka] = useState("Pripremi se...");
  const [ciklusId, setCiklusId] = useState(0);

  const tajmerRef = useRef(null);
  const stopTajmerRef = useRef(null);

  const audioTocno = useRef(new Audio("/audio/tocno.mp3"));
  const audioNetocno = useRef(new Audio("/audio/netocno.mp3"));

  useEffect(() => {
    if (bodovi >= 3) {
      ocistiSveTajmere();
      onTocno();
      return;
    }

    pokreniCiklus();

    return () => ocistiSveTajmere();
  }, [bodovi, ciklusId]);

  const ocistiSveTajmere = () => {
    if (tajmerRef.current) clearTimeout(tajmerRef.current);
    if (stopTajmerRef.current) clearTimeout(stopTajmerRef.current);
  };

  const pokreniCiklus = () => {
    ocistiSveTajmere();

    if (bodovi >= 3) return;

    setOdreagirao(false);
    setStanjeZadatka("cekanje");

    const nasumicnoVrijeme = Math.floor(Math.random() * 1500) + 1500;

    tajmerRef.current = setTimeout(() => {
      const tip = Math.random() < 0.6 ? "GO" : "STOP";
      setStanjeZadatka(tip);

      if (tip === "GO") {
        setPoruka("KLIKNI BRZO!");
        tajmerRef.current = setTimeout(() => {
          provjeriGoIstek();
        }, 1500);
      } else if (tip === "STOP") {
        setPoruka("NE KLIKAJ! ČEKAJ...");
        stopTajmerRef.current = setTimeout(() => {
          provjeriStopUspjeh();
        }, 2000);
      }
    }, nasumicnoVrijeme);
  };

  // GREŠKA: Isteklo vrijeme na GO
  const provjeriGoIstek = () => {
    setOdreagirao(true);

    audioNetocno.current.currentTime = 0;
    audioNetocno.current
      .play()
      .then(() => {
        setPoruka("Pre sporo! Vraćamo se na 0.");
      })
      .catch(() => {
        setPoruka("Pre sporo! Vraćamo se na 0.");
      });

    tajmerRef.current = setTimeout(() => {
      setBodovi(0);
      setCiklusId((prev) => prev + 1);
    }, 1500);
  };

  // USPJEH: Izdržao stop bez klika
  const provjeriStopUspjeh = () => {
    setOdreagirao(true);

    audioTocno.current.currentTime = 0;
    audioTocno.current
      .play()
      .then(() => {
        setPoruka("Odlično miruješ! +1");
      })
      .catch(() => {
        setPoruka("Odlično miruješ! +1");
      });

    tajmerRef.current = setTimeout(() => {
      setBodovi((stariBodovi) => stariBodovi + 1);
    }, 1500);
  };

  // Klik na ekran
  const rukujKlikomEkrana = () => {
    // Ignoriraj klik ako je korisnik odreagirao ili vrijeme isteklo
    if (odreagirao) return;
    setOdreagirao(true);

    ocistiSveTajmere();

    if (stanjeZadatka === "GO") {
      audioTocno.current.currentTime = 0;
      audioTocno.current
        .play()
        .then(() => {
          setPoruka("Bravo! Brz klik! +1");
        })
        .catch(() => {
          setPoruka("Bravo! Brz klik! +1");
        });

      tajmerRef.current = setTimeout(() => {
        setBodovi((stariBodovi) => stariBodovi + 1);
      }, 1500);
    } else if (stanjeZadatka === "STOP") {
      audioNetocno.current.currentTime = 0;
      audioNetocno.current
        .play()
        .then(() => {
          setPoruka("Ajoj, pazi! STOP znači mir... Vraćamo se na 0.");
        })
        .catch(() => {
          setPoruka("Ajoj, pazi! STOP znači mir... Vraćamo se na 0.");
        });

      tajmerRef.current = setTimeout(() => {
        setBodovi(0);
        setCiklusId((prev) => prev + 1);
      }, 1500);
    } else {
      audioNetocno.current.currentTime = 0;
      audioNetocno.current
        .play()
        .then(() => {
          setPoruka("Prerano! Čekaj znak... Vraćamo se na 0.");
        })
        .catch(() => {
          setPoruka("Prerano! Čekaj znak... Vraćamo se na 0.");
        });

      tajmerRef.current = setTimeout(() => {
        setBodovi(0);
        setCiklusId((prev) => prev + 1);
      }, 1500);
    }
  };

  return (
    <div
      onClick={rukujKlikomEkrana}
      className="fixed inset-0 flex flex-col items-center justify-center gap-12 cursor-pointer select-none"
    >
      {/* Gornji tekst s uputama */}
      <div className="bg-white/90 px-8 py-3 rounded-2xl shadow-md text-center pointer-events-none z-10 absolute top-32">
        <h2 className="text-3xl font-bold tracking-dyslexia text-blue-950">
          Trening pažnje: GO / STOP
        </h2>
        <p className="text-xl font-bold text-blue-900 mt-2">{poruka}</p>
        <p className="text-sm font-semibold text-gray-500 mt-1">
          Zaredom: {bodovi} / 3
        </p>
      </div>

      {/* Središnji krug */}
      <div className="flex items-center justify-center pointer-events-none w-full">
        {stanjeZadatka === "cekanje" && (
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gray-300 border-8 border-white flex items-center justify-center shadow-2xl aspect-square style-pulsiranje">
            <span className="text-gray-700 text-5xl font-extrabold font-custom tracking-wider">
              Čekaj
            </span>
          </div>
        )}

        {stanjeZadatka === "GO" && (
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-green-500 border-8 border-white flex items-center justify-center shadow-2xl aspect-square scale-105 transition-all duration-100">
            <span className="text-white text-7xl font-extrabold font-custom tracking-wider drop-shadow-md">
              Go
            </span>
          </div>
        )}

        {stanjeZadatka === "STOP" && (
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-red-500 border-8 border-white flex items-center justify-center shadow-2xl aspect-square scale-105 transition-all duration-100">
            <span className="text-white text-7xl font-extrabold font-custom tracking-wider drop-shadow-md">
              Stop
            </span>
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&display=swap');
        
        .font-custom {
          font-family: 'Montserrat', sans-serif;
        }

        @keyframes customPulse {
          0% { background-color: #d1d5db; }
          50% { background-color: #bfdbfe; }
          100% { background-color: #fca5a5; }
        }
        .style-pulsiranje {
          animation: customPulse 2s infinite alternate ease-in-out !important;
        }
      `}</style>
    </div>
  );
}
