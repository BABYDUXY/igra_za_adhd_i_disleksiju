import { useState } from "react";
import IgraJedan from "./components/IgraJedan";
import IgraDva from "./components/IgraDva";
import IgraTri from "./components/IgraTri";
import ZavrsniEkran from "./components/ZavrsniEkran";
import TrakaNapretka from "./components/TrakaNapretka";
import PocetniEkran from "./components/PocetniEkran";

function App() {
  const [screen, setScreen] = useState("pocetna");
  const [zvijezde, setZvijezde] = useState(0);

  return (
    <div className="h-screen w-screen flex flex-col justify-between p-6 relative select-none">
      {/* Traka sa zvjezdicama se vidi svugdje osim na samom početku i kraju */}
      {screen !== "pocetna" && screen !== "zavrsni" && (
        <TrakaNapretka trenutnoZvijezda={zvijezde} />
      )}

      <main className="flex-1 flex items-center justify-center">
        {screen === "pocetna" && (
          <PocetniEkran onStart={() => setScreen("igra1")} />
        )}

        {screen === "igra1" && (
          <IgraJedan
            onTocno={() => {
              setZvijezde(1);
              setScreen("igra2");
            }}
          />
        )}

        {screen === "igra2" && (
          <div className="flex flex-col items-center w-full">
            <IgraDva
              onTocno={() => {
                setZvijezde((prev) => prev + 1);

                setScreen("igra3");
              }}
            />
          </div>
        )}
        {screen === "igra3" && (
          <div className="flex flex-col items-center w-full">
            <IgraTri
              onTocno={() => {
                setZvijezde((prev) => prev + 1);
                setScreen("zavrsni");
              }}
            />
          </div>
        )}
        {screen === "zavrsni" && (
          <ZavrsniEkran
            onReset={() => {
              setZvijezde(0);
              setScreen("pocetna");
            }}
          />
        )}
      </main>
    </div>
  );
}

export default App;
