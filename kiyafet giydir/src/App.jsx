import { useState, useEffect } from "react";
import "./App.css";
import {
  marka_verileri,
  ustGorseller,
  altGorseller,
  sagUstGorseller,
  sagAltGorseller,
} from "./constants/data";

const markalar = marka_verileri ? Object.keys(marka_verileri) : [];

function App() {
  // TÜM STATE'LER
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [password, setPassword] = useState("");
  const gizliKod = "a3Vtc2FsMjQxMg==";

  const [seciliMarka, setSeciliMarka] = useState(markalar[0]);
  const [seciliObje, setSeciliObje] = useState(null);

  const [ustIndex, setUstIndex] = useState(0);
  const [altIndex, setAltIndex] = useState(0);

  const [sagUstIndex, setSagUstIndex] = useState(0);
  const [sagAltIndex, setSagAltIndex] = useState(0);

  const [scrollVisible, setScrollVisible] = useState(false);

  // TÜM EFFECT'LER
  // useEffect içinde sayfa ilk açıldığında kontrol et
  useEffect(() => {
    const dahaOnceGirdiMi = localStorage.getItem("projeErisim");
    if (dahaOnceGirdiMi === "onaylandi") {
      setIsAuthorized(true);
    }
  }, []);

  useEffect(() => {
    const toggleVisibility = () => {
      // Sayfa 300px aşağı kaydırıldığında butonu göster
      if (window.pageYOffset > 300) {
        setScrollVisible(true);
      } else {
        setScrollVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // FONKSİYONLAR
  const handleLogin = (e) => {
    e.preventDefault();
    if (btoa(password) === gizliKod) {
      localStorage.setItem("projeErisim", "onaylandi");
      setIsAuthorized(true);
    } else {
      alert("Hatalı kod!");
    }
  };
  /* --- Yukarı Çık Butonu ---*/
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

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

  // BEKÇİ KONTROLÜ (TÜM Hook'lardan SONRA olmalı!)
  // Eğer yetki yoksa sadece giriş ekranını göster
  if (!isAuthorized) {
    return (
      <div className="login-screen">
        <div className="login-box">
          <h2>Proje Erişimi</h2>
          <p>Lütfen devam etmek için erişim kodunu girin.</p>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Kod"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Giriş Yap</button>
          </form>
        </div>
      </div>
    );
  }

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
      {/* Yukarı Çık Butonu */}
      {scrollVisible && (
        <button className="yukari-cik" onClick={scrollToTop} title="Yukarı Çık">
          &#8593;
        </button>
      )}
    </>
  );
}

export default App;
