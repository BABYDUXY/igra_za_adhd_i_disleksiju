import { useEffect, useRef } from "react";

export default function ZavrsniEkran({ onReset }) {
  const pobjedaAudio = useRef(new Audio("/audio/pobjeda.mp3"));

  useEffect(() => {
    pobjedaAudio.current.currentTime = 0;
    pobjedaAudio.current
      .play()
      .catch((e) => console.log("Audio play error:", e));
  }, []);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center gap-12 bg-blue-50/30 select-none z-50">
      {/* Zvjezdice */}
      <div className="flex gap-8 items-center justify-center">
        {[1, 2, 3].map((index) => (
          <span
            key={index}
            style={{ animationDelay: `${index * 0.2}s` }}
            className="text-8xl md:text-9xl text-fokusko-yellow drop-shadow-lg transform style-pulsiranje-emoji-zvijezda inline-block"
          >
            ⭐
          </span>
        ))}
      </div>

      {/* Poruka pohvale*/}
      <div className="text-center bg-white/90 mt-8 px-10 py-6 rounded-3xl shadow-md max-w-[50%] mx-4 pointer-events-none">
        <h1 className="text-4xl md:text-5xl font-black font-custom text-blue-950 tracking-wide">
          Bravo, uspio si!
        </h1>
      </div>

      <button
        onClick={onReset}
        className="bg-green-500 border-b-8 border-green-600 active:border-b-0 active:translate-y-2 text-white text-3xl md:text-4xl font-extrabold font-custom px-12 py-5 rounded-3xl shadow-xl transition-all tracking-wider cursor-pointer uppercase"
      >
        Igraj ponovno
      </button>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&display=swap');
        
        .font-custom {
          font-family: 'Montserrat', sans-serif;
        }

        @keyframes laganoPulsiranje {
          0% { 
            transform: scale(1.1); 
            filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
          }
          50% { 
            transform: scale(1.25); 
            filter: drop-shadow(0 15px 20px rgba(250, 204, 21, 0.6));
          }
          100% { 
            transform: scale(1.1); 
            filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
          }
        }

        .style-pulsiranje-emoji-zvijezda {
          animation: laganoPulsiranje 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
