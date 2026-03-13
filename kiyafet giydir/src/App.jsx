import { useState } from "react";
import "./App.css";
import hotic1 from "../src/assets/ayakkabi/hotic/hotic1.png";
import hotic2 from "../src/assets/ayakkabi/hotic/hotic2.png";
import hotic3 from "../src/assets/ayakkabi/hotic/hotic3.png";
import hotic4 from "../src/assets/ayakkabi/hotic/hotic4.png";
import hotic5 from "../src/assets/ayakkabi/hotic/hotic5.png";
import hotic6 from "../src/assets/ayakkabi/hotic/hotic6.png";
import hotic7 from "../src/assets/ayakkabi/hotic/hotic7.png";
import hotic8 from "../src/assets/ayakkabi/hotic/hotic8.png";
import hotic9 from "../src/assets/ayakkabi/hotic/hotic9.png";
import hotic10 from "../src/assets/ayakkabi/hotic/hotic10.png";
import hotic11 from "../src/assets/ayakkabi/hotic/hotic11.png";
import derimod1 from "../src/assets/ayakkabi/derimod/derimod1.png";
import derimod2 from "../src/assets/ayakkabi/derimod/derimod2.png";
import derimod3 from "../src/assets/ayakkabi/derimod/derimod3.png";
import derimod4 from "../src/assets/ayakkabi/derimod/derimod4.png";
import derimod5 from "../src/assets/ayakkabi/derimod/derimod5.png";
import derimod6 from "../src/assets/ayakkabi/derimod/derimod6.png";
import derimod7 from "../src/assets/ayakkabi/derimod/derimod7.png";
import derimod8 from "../src/assets/ayakkabi/derimod/derimod8.png";
import derimod9 from "../src/assets/ayakkabi/derimod/derimod9.png";
import derimod10 from "../src/assets/ayakkabi/derimod/derimod10.png";
import derimod11 from "../src/assets/ayakkabi/derimod/derimod11.png";
import kemal1 from "../src/assets/ayakkabi/kemal_tanca/kemalt1.png";
import tamer1 from "../src/assets/ayakkabi/tamer_tanca/tamert1.png";
import tamer2 from "../src/assets/ayakkabi/tamer_tanca/tamert2.png";
import tamer3 from "../src/assets/ayakkabi/tamer_tanca/tamert3.png";
import tamer4 from "../src/assets/ayakkabi/tamer_tanca/tamert4.png";
import boyner1 from "../src/assets/ayakkabi/boyner/boyner1.png";
import boyner2 from "../src/assets/ayakkabi/boyner/boyner2.png";
import boyner3 from "../src/assets/ayakkabi/boyner/boyner3.png";
import boyner4 from "../src/assets/ayakkabi/boyner/boyner4.png";
import boyner5 from "../src/assets/ayakkabi/boyner/boyner5.png";
import boyner6 from "../src/assets/ayakkabi/boyner/boyner6.png";
import boyner7 from "../src/assets/ayakkabi/boyner/boyner7.png";
import boyner8 from "../src/assets/ayakkabi/boyner/boyner8.png";

const marka_verileri = {
  Hotic: [
    hotic1,
    hotic2,
    hotic3,
    hotic4,
    hotic5,
    hotic6,
    hotic7,
    hotic8,
    hotic9,
    hotic10,
    hotic11,
  ],
  Derimod: [
    derimod1,
    derimod2,
    derimod3,
    derimod4,
    derimod5,
    derimod6,
    derimod7,
    derimod8,
    derimod9,
    derimod10,
    derimod11,
  ],
  KemalTanca: [kemal1],
  TamerTanca: [tamer1, tamer2, tamer3, tamer4],
  Boyner: [
    boyner1,
    boyner2,
    boyner3,
    boyner4,
    boyner5,
    boyner6,
    boyner7,
    boyner8,
  ],
};
const markalar = Object.keys(marka_verileri);

function App() {
  const [seciliMarka, setSeciliMarka] = useState(markalar[0]);

  return (
    <>
      <section id="secim">
        <div className="section-box">
          <button
            onClick={() =>
              document
                .getElementById("ayakkabi")
                .scrollIntoView({ behavior: "smooth" })
            }
            className="btn-secim magenta"
          >
            ayakkabi
          </button>
          <button
            onClick={() =>
              document
                .getElementById("kombin")
                .scrollIntoView({ behavior: "smooth" })
            }
            className="btn-secim magenta"
          >
            Kombin
          </button>
        </div>
      </section>
      <section id="ayakkabi">
        {/* 1. Marka Sekmeleri */}
        <div className="tab-menu">
          {markalar.map((marka) => (
            <button
              key={marka}
              className={`tab-button ${seciliMarka === marka ? "active" : ""}`}
              onClick={() => setSeciliMarka(marka)}
            >
              {marka}
            </button>
          ))}
        </div>

        {/* 2. Dinamik Görsel Grid Alanı */}
        <div className="gorsel-grid">
          {marka_verileri[seciliMarka].map((foto, index) => (
            <div key={index} className="ayakkabi-kart">
              <img src={foto} alt={`${seciliMarka}-${index}`} />
            </div>
          ))}
        </div>
      </section>
      <section id="kombin">
        <h1>kombin ekranı</h1>
      </section>
    </>
  );
}

export default App;
