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
import nike1 from "../src/assets/ayakkabi/nike/nike1.png";
import nike2 from "../src/assets/ayakkabi/nike/nike2.png";
import nike3 from "../src/assets/ayakkabi/nike/nike3.png";
import nike4 from "../src/assets/ayakkabi/nike/nike4.png";
import adidas1 from "../src/assets/ayakkabi/adidas/adidas1.png";
import adidas2 from "../src/assets/ayakkabi/adidas/adidas2.png";
import adidas3 from "../src/assets/ayakkabi/adidas/adidas3.png";
import adidas4 from "../src/assets/ayakkabi/adidas/adidas4.png";
import shirt1 from "../src/assets/kombin/shirt1.png";
import shirt2 from "../src/assets/kombin/shirt2.png";
import shirt3 from "../src/assets/kombin/shirt3.png";
import pants1 from "../src/assets/kombin/pant21.png";
import pants2 from "../src/assets/kombin/pants2.png";
import pants3 from "../src/assets/kombin/pants3.png";
import pants4 from "../src/assets/kombin/pants4.png";
import pants5 from "../src/assets/kombin/pants5.png";
import pin1 from "../src/assets/kombin/pin1.png";
import pin2 from "../src/assets/kombin/pin2.png";
import pin3 from "../src/assets/kombin/pin3.png";
import pin4 from "../src/assets/kombin/pin4.png";
import pin5 from "../src/assets/kombin/pin5.png";
import pin6 from "../src/assets/kombin/pin8.png";
import pin7 from "../src/assets/kombin/pin9.png";
import pin8 from "../src/assets/kombin/pin10.jpg";

const marka_verileri = {
  Hotic: [
    {
      img: hotic1,
      url: "https://www.hotic.com.tr/beyaz-erkek-deri-beyaz-yuksek-tabanli-spor-ayakkabi-02ayh305880a900-p-11391",
    },
    {
      img: hotic2,
      url: "https://www.hotic.com.tr/bej-erkek-suet-deri-bej-hafif-tabanli-spor-ayakkabi-02ayh305850a300-p-18429",
    },
    {
      img: hotic3,
      url: "https://www.hotic.com.tr/bej-erkek-deri-vizon-hafif-tabanli-spor-ayakkabi-02ayh305840a260-p-18423",
    },
    {
      img: hotic4,
      url: "https://www.hotic.com.tr/beyaz-erkek-deri-beyaz-ultra-hafif-tabanli-spor-ayakkabi-02ayh305780a900-p-18417",
    },
    {
      img: hotic5,
      url: "https://www.hotic.com.tr/gri-erkek-suet-deri-gri-spor-ayakkabi-02ayh305700a230-p-10745",
    },
    {
      img: hotic6,
      url: "https://www.hotic.com.tr/siyah-erkek-deri-siyah-yumusak-dokulu-spor-ayakkabi-02ayh312100a100-p-25052",
    },
    {
      img: hotic7,
      url: "https://www.hotic.com.tr/kahverengi-erkek-deri-kahverengi-bagcik-detayli-comfort-spor-ayakkabi-02ayh314120a480-p-23714",
    },
    {
      img: hotic8,
      url: "https://www.hotic.com.tr/kahverengi-erkek-deri-kahverengi-bagcik-detayli-yumusak-dokulu-spor-ayakkabi-02ayh319650a480-p-27474",
    },
    {
      img: hotic9,
      url: "https://www.hotic.com.tr/kahverengi-erkek-deri-kahverengi-kalin-tabanli-spor-ayakkabi-02ayh312060a480-p-23951",
    },
    {
      img: hotic10,
      url: "https://www.hotic.com.tr/siyah-erkek-deri-siyah-ultra-hafif-tabanli-spor-ayakkabi-02ayh305780a100-p-10979",
    },
    {
      img: hotic11,
      url: "https://www.hotic.com.tr/siyah-erkek-deri-siyah-kalin-tabanli-spor-ayakkabi-02ayh312140a100-p-23969",
    },
  ],
  Derimod: [
    {
      img: derimod1,
      url: "https://derimod.com.tr/products/erkek-kahverengi-bagcikli-deri-casual-sneaker-25wfd676918-5637145360?variant=51026549080377",
    },
    {
      img: derimod2,
      url: "https://derimod.com.tr/products/erkek-bej-bagcikli-suet-deri-sneaker-25wfd633110-5637145330?variant=50982703071545",
    },
    {
      img: derimod3,
      url: "https://derimod.com.tr/products/erkek-siyah-bagcikli-deri-casual-sneaker-25wfd674918-5637145339?variant=50981895274809",
    },
    {
      img: derimod4,
      url: "https://derimod.com.tr/products/erkek-siyah-bagcikli-deri-sneaker-25sfd756214?variant=50639391260985",
    },
    {
      img: derimod5,
      url: "https://derimod.com.tr/products/erkek-kahverengi-bagcikli-deri-casual-sneaker-25wfd660318-5637145360?variant=50997227094329",
    },
    {
      img: derimod6,
      url: "https://derimod.com.tr/products/erkek-beyaz-bagcikli-deri-sneaker-25sfd640714?variant=50400064176441",
    },
    {
      img: derimod7,
      url: "https://derimod.com.tr/products/erkek-siyah-bagcikli-deri-sneaker-25wfd630718-5637145339?variant=50982719029561",
    },
    {
      img: derimod8,
      url: "https://derimod.com.tr/products/erkek-vizon-bagcikli-kalin-tabanli-suet-deri-sneaker-25wfd631010-5637145755?variant=51128660951353",
    },
    {
      img: derimod9,
      url: "https://derimod.com.tr/products/erkek-siyah-bagcikli-deri-sneaker-25wfd685418-5637145339?variant=51026197184825",
    },
    {
      img: derimod10,
      url: "https://derimod.com.tr/products/erkek-siyah-bagcikli-deri-sneaker-25wfd691418-5637145339?variant=50997201011001",
    },
    {
      img: derimod11,
      url: "https://derimod.com.tr/products/erkek-beyaz-bagcikli-kalin-tabanli-deri-sneaker-26sfd693414-5637145326?variant=51952657334585",
    },
  ],
  KemalTanca: [
    {
      img: kemal1,
      url: "https://www.kemaltancaonline.com/kemal-tanca-erkek-gunluk-ayakkabi-2433-27790",
    },
  ],
  TamerTanca: [
    {
      img: tamer1,
      url: "https://www.tamertanca.com.tr/tamer-tanca-erkek-hakiki-deri-siyah-sneakers-spor-ayakkabi-11220",
    },
    {
      img: tamer2,
      url: "https://www.tamertanca.com.tr/tamer-tanca-erkek-hakiki-deri-fildisi-sneakers-spor-ayakkabi-10010",
    },
    {
      img: tamer3,
      url: "https://www.tamertanca.com.tr/tamer-tanca-erkek-hakiki-deri-siyah-sneakers-spor-ayakkabi-2950",
    },
    {
      img: tamer4,
      url: "https://www.tamertanca.com.tr/tamer-tanca-erkek-hakiki-deri-siyah-analin-sneakers-spor-ayakkabi-8817",
    },
  ],
  Boyner: [
    {
      img: boyner1,
      url: "https://www.boyner.com.tr/karl-lagerfeld-siyah-erkek-deri-sneaker-kapri-outline-nft-p-15649195",
    },
    {
      img: boyner2,
      url: "https://www.boyner.com.tr/polo-ralph-lauren-siyah-erkek-deri-sneaker-hrt-aera-pp-p-15502486",
    },
    {
      img: boyner3,
      url: "https://www.boyner.com.tr/polo-ralph-lauren-beyaz-erkek-deri-sneaker-hrt-aera-pp-p-15502548",
    },
    {
      img: boyner4,
      url: "https://www.boyner.com.tr/?srsltid=AfmBOopormJTuJ2lgDgaO2I0m2f3C1DpgfLdtV9UWWavBU4jm87oEcX8",
    },
    {
      img: boyner5,
      url: "https://www.boyner.com.tr/?srsltid=AfmBOopormJTuJ2lgDgaO2I0m2f3C1DpgfLdtV9UWWavBU4jm87oEcX8",
    },
    {
      img: boyner6,
      url: "https://www.boyner.com.tr/?srsltid=AfmBOopormJTuJ2lgDgaO2I0m2f3C1DpgfLdtV9UWWavBU4jm87oEcX8",
    },
    {
      img: boyner7,
      url: "https://www.boyner.com.tr/?srsltid=AfmBOopormJTuJ2lgDgaO2I0m2f3C1DpgfLdtV9UWWavBU4jm87oEcX8",
    },
    {
      img: boyner8,
      url: "https://www.boyner.com.tr/?srsltid=AfmBOopormJTuJ2lgDgaO2I0m2f3C1DpgfLdtV9UWWavBU4jm87oEcX8",
    },
  ],
  Nike: [
    {
      img: nike1,
      url: "https://www.nike.com/tr/t/air-jordan-1-low-ayakkab%C4%B1s%C4%B1-Q2ZLMh/553558-040",
    },
    {
      img: nike2,
      url: "https://www.nike.com/tr/t/air-force-1-07-ayakkab%C4%B1s%C4%B1-iABbDzaO/IQ0293-030",
    },
    {
      img: nike3,
      url: "https://www.nike.com/tr/t/air-force-1-07-ayakkab%C4%B1s%C4%B1-wewpK9TM/IQ0614-060",
    },
    {
      img: nike4,
      url: "https://www.nike.com/tr/t/dunk-low-gore-tex-ayakkab%C4%B1s%C4%B1-TKbllJkK/HQ2053-001",
    },
  ],
  Adidas: [
    {
      img: adidas1,
      url: "https://www.adidas.com.tr/tr/samba-og-ayakkabi/IH6817.html",
    },
    {
      img: adidas2,
      url: "https://www.adidas.com.tr/tr/forum-low-ayakkabi/JQ0208.html",
    },
    {
      img: adidas3,
      url: "https://www.adidas.com.tr/tr/handball-top-rm-ayakkabi/JR4295.html",
    },
    {
      img: adidas4,
      url: "https://www.adidas.com.tr/tr/samba-decon-ayakkabi/IF0641.html",
    },
  ],
};
const markalar = Object.keys(marka_verileri);

function App() {
  const [seciliMarka, setSeciliMarka] = useState(markalar[0]);
  // const [seciliGorsel, setSeciliGorsel] = useState(null);
  const [seciliObje, setSeciliObje] = useState(null);

  // Üst ve alt parçalar için ayrı state'ler
  const [ustIndex, setUstIndex] = useState(0);
  const [altIndex, setAltIndex] = useState(0);

  // Veri örnekleri (Buraya kendi import ettiğin görselleri koyacaksın)
  const ustGorseller = [
    {
      img: shirt1,
      url: "https://www.massimodutti.com/tr/regular-fit-cizgili-poplin-gomlek-l01918258?pelement=56745143",
    },
    {
      img: shirt2,
      url: "https://www.massimodutti.com/tr/100-keten-slim-fit-gomlek-l01927260?pelement=57241724",
    },
    {
      img: shirt3,
      url: "https://www.massimodutti.com/tr/100-keten-slim-fit-gomlek-l01927260?pelement=57252859",
    },
  ]; // Örn: 5 adet
  const altGorseller = [pants1, pants3, pants2, pants4, pants5]; // 5 adet

  const kaydir = (yon, tip) => {
    if (tip === "ust") {
      if (yon === "sag")
        setUstIndex((prev) => (prev + 1) % ustGorseller.length);
      else
        setUstIndex(
          (prev) => (prev - 1 + ustGorseller.length) % ustGorseller.length,
        );
    } else {
      if (yon === "sag")
        setAltIndex((prev) => (prev + 1) % altGorseller.length);
      else
        setAltIndex(
          (prev) => (prev - 1 + altGorseller.length) % altGorseller.length,
        );
    }
  };

  // --- (Sağ Taraf - %30) ---
  const [sagUstIndex, setSagUstIndex] = useState(0);
  const [sagAltIndex, setSagAltIndex] = useState(0);

  const sagUstGorseller = [pin1, pin2, pin3, pin4];

  const sagAltGorseller = [pin5, pin6, pin7, pin8];

  const kaydirSagTaraf = (yon, tip) => {
    if (tip === "ust") {
      if (yon === "sag")
        setSagUstIndex((prev) => (prev + 1) % sagUstGorseller.length);
      else
        setSagUstIndex(
          (prev) =>
            (prev - 1 + sagUstGorseller.length) % sagUstGorseller.length,
        );
    } else {
      if (yon === "sag")
        setSagAltIndex((prev) => (prev + 1) % sagAltGorseller.length);
      else
        setSagAltIndex(
          (prev) =>
            (prev - 1 + sagAltGorseller.length) % sagAltGorseller.length,
        );
    }
  };
  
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
            className="btn-secim champagne"
          >
            Ayakkabı
          </button>
          <button
            onClick={() =>
              document
                .getElementById("kombin")
                .scrollIntoView({ behavior: "smooth" })
            }
            className="btn-secim champagne"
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
          {marka_verileri[seciliMarka]?.map((item, index) => (
            <div
              key={index}
              className="ayakkabi-kart"
              onClick={() => setSeciliObje(item)} // Tüm objeyi gönderiyoruz
            >
              <img src={item.img} alt="ayakkabi" />
            </div>
          ))}
        </div>
        {/* 3. Modal Bölümü */}
        {seciliObje && (
          <div className="modal-overlay" onClick={() => setSeciliObje(null)}>
            <div className="modal-icerik" onClick={(e) => e.stopPropagation()}>
              <span className="kapat-btn" onClick={() => setSeciliObje(null)}>
                &times;
              </span>

              {/* Resme tıklandığında linke gitmesi için <a> etiketi ekledik */}
              <a href={seciliObje.url} target="_blank" rel="noreferrer">
                <img
                  src={seciliObje.img}
                  alt="Büyük Görsel"
                  title="Satın almak için tıkla!"
                  style={{ cursor: "pointer" }}
                />
              </a>

              <p
                style={{
                  color: "white",
                  textAlign: "center",
                  marginTop: "10px",
                  marginLeft: "10px",
                }}
              >
                Ürüne gitmek için resme tıkla
              </p>
            </div>
          </div>
        )}
      </section>
      <section id="kombin">
        {/* SOL BÖLÜM (%70) */}
        <div className="kombin-sol">
          {/* Üst Parça */}
          <div className="kombin-slider-container">
            <button className="ok-btn sol" onClick={() => kaydir("sol", "ust")}>
              &#10094;
            </button>
            <div className="gorsel-alani">
              {/* 3'lü Görünüm Mantığı */}
              {[0, 1, 2].map((offset) => {
                // Önemli: Dizinin içinden objeyi çekiyoruz
                const item =
                  ustGorseller[(ustIndex + offset) % ustGorseller.length];

                // Eğer item gelmezse (yüklenemezse) boş dön ki sayfa çökmesin
                if (!item) return null;

                return (
                  <a
                    key={offset}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="slider-link"
                  >
                    <img src={item.img} alt={`ust-${offset}`} />
                  </a>
                );
              })}
            </div>
            <button className="ok-btn sag" onClick={() => kaydir("sag", "ust")}>
              &#10095;
            </button>
          </div>

          {/* Alt Parça */}
          <div className="kombin-slider-container">
            <button className="ok-btn sol" onClick={() => kaydir("sol", "alt")}>
              &#10094;
            </button>
            <div className="gorsel-alani">
              <img src={altGorseller[altIndex % altGorseller.length]} alt="1" />
              <img
                src={altGorseller[(altIndex + 1) % altGorseller.length]}
                alt="2"
              />
              <img
                src={altGorseller[(altIndex + 3) % altGorseller.length]}
                alt="3"
              />
            </div>
            <button className="ok-btn sag" onClick={() => kaydir("sag", "alt")}>
              &#10095;
            </button>
          </div>
        </div>

        {/* SAĞ BÖLÜM (%30) */}
        <div className="kombin-sag">
          <div className="kombin-sag">
            {/* Sağ Üst Karosel (2 Görsel) */}
            <div className="kombin-sag-slider">
              <h3>Pinterest Kombinleri</h3>
              <div className="slider-konteyner">
                <button
                  className="ok-btn-sag sol"
                  onClick={() => kaydirSagTaraf("sol", "ust")}
                >
                  &#10094;
                </button>

                <div className="sag-gorsel-grid">
                  {[0, 1].map((offset) => {
                    const gorsel =
                      sagUstGorseller[
                        (sagUstIndex + offset) % sagUstGorseller.length
                      ];
                    return (
                      <img
                        key={offset}
                        src={gorsel}
                        alt="Sag Ust"
                        className="tek-gorsel"
                      />
                    );
                  })}
                </div>

                <button
                  className="ok-btn-sag sag"
                  onClick={() => kaydirSagTaraf("sag", "ust")}
                >
                  &#10095;
                </button>
              </div>
            </div>

            {/* Sağ Alt Karosel (2 Görsel) */}
            <div className="kombin-sag-slider">
              <div className="slider-konteyner">
                <button
                  className="ok-btn-sag sol"
                  onClick={() => kaydirSagTaraf("sol", "alt")}
                >
                  &#10094;
                </button>

                <div className="sag-gorsel-grid">
                  {[0, 1].map((offset) => {
                    const gorsel =
                      sagAltGorseller[
                        (sagAltIndex + offset) % sagAltGorseller.length
                      ];
                    return (
                      <img
                        key={offset}
                        src={gorsel}
                        alt="Sag Alt"
                        className="tek-gorsel"
                      />
                    );
                  })}
                </div>

                <button
                  className="ok-btn-sag sag"
                  onClick={() => kaydirSagTaraf("sag", "alt")}
                >
                  &#10095;
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
