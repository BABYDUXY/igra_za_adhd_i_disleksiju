export default function TrakaNapretka({ trenutnoZvijezda }) {
  const ukupnoZvijezda = [1, 2, 3];

  return (
    <div className="w-full flex justify-center items-center gap-6 py-4 bg-white/40 backdrop-blur-sm rounded-2xl shadow-xs max-w-md mx-auto">
      {ukupnoZvijezda.map((index) => (
        <span
          key={index}
          className={`text-5xl transition-all duration-500 transform ${
            index <= trenutnoZvijezda
              ? "text-fokusko-yellow drop-shadow-md scale-110"
              : "text-gray-300 grayscale opacity-40"
          }`}
        >
          ⭐
        </span>
      ))}
    </div>
  );
}
