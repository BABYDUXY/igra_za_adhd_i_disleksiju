import React from "react";

export default function PocetniEkran({ onStart }) {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center gap-12 bg-slate-50 select-none">
      <div className="text-center">
        <h1 className="text-7xl md:text-9xl font-black font-custom text-blue-950 drop-shadow-sm tracking-tight">
          FOKUSKO
        </h1>
        <p className="text-xl md:text-2xl font-bold font-custom text-blue-900/60 mt-2 uppercase tracking-widest">
          Trening pažnje i koncentracije
        </p>
      </div>

      <button
        onClick={onStart}
        className="bg-green-500 border-b-8 border-green-600 active:border-b-0 active:translate-y-2 text-white text-3xl md:text-4xl font-extrabold font-custom px-16 py-6 rounded-3xl shadow-2xl transition-all tracking-wider uppercase cursor-pointer"
      >
        Započni igru
      </button>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&display=swap');
        
        .font-custom {
          font-family: 'Montserrat', sans-serif;
        }

        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        .animate-bounce-slow {
          animation: bounceSlow 3s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
