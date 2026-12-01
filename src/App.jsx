import React, { useState, useEffect } from "react";
import {
  Phone,
  MapPin,
  ShieldCheck,
  Snowflake,
  Flame,
  Wrench,
  CheckCircle2,
  X,
  Menu,
  Send,
  ExternalLink,
  Calculator,
  Sparkles,
  Clock,
  Award,
  ThermometerSnowflake,
  Wifi,
  Zap,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Droplets,
  Gauge,
  Truck,
  MessageCircle,
  Mail
} from "lucide-react";
import { SITE_CONFIG } from "./config";
import { KLIME_DATA, USLUGE_DATA } from "./klimeData";
import "./App.css";

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const KpIcon = () => (
  <span className="kp-badge-icon" title="KupujemProdajem oglas">KP</span>
);

const SjenicaFrigoLogo = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="sf-custom-logo"
  >
    <defs>
      <linearGradient id="badgeBg" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0b1324" />
        <stop offset="100%" stopColor="#172554" />
      </linearGradient>
      <linearGradient id="rimGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="50%" stopColor="#e2e8f0" />
        <stop offset="100%" stopColor="#f97316" />
      </linearGradient>
      <linearGradient id="coldWave" x1="10" y1="28" x2="32" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#bae6fd" />
        <stop offset="50%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#0284c7" />
      </linearGradient>
      <linearGradient id="hotWave" x1="32" y1="28" x2="54" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fde047" />
        <stop offset="45%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#dc2626" />
      </linearGradient>
    </defs>

    <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#badgeBg)" stroke="url(#rimGrad)" strokeWidth="2.2" />
    <path d="M12 34L23 20L31 28L40 17L52 34H12Z" fill="rgba(255, 255, 255, 0.08)" />
    <rect x="13" y="13" width="38" height="11" rx="4" fill="#ffffff" />
    <rect x="17" y="20" width="30" height="2" rx="1" fill="#0f172a" />
    <circle cx="46" cy="16.5" r="1.4" fill="#0284c7" />

    <path
      d="M22 26C17 31 15 38 19 46C20.5 49 23.5 51 26 52C23.5 47 23.5 41 26.5 35C28 32 27.5 28.5 22 26Z"
      fill="url(#coldWave)"
    />
    <g stroke="#e0f2fe" strokeWidth="1.8" strokeLinecap="round">
      <line x1="15" y1="33" x2="15" y2="43" />
      <line x1="10.7" y1="35.5" x2="19.3" y2="40.5" />
      <line x1="10.7" y1="40.5" x2="19.3" y2="35.5" />
    </g>

    <path
      d="M42 26C47 31 49 38 45 46C43.5 49 40.5 51 38 52C40.5 47 40.5 41 37.5 35C36 32 36.5 28.5 42 26Z"
      fill="url(#hotWave)"
    />
    <path
      d="M48.5 31.5C48.5 31.5 53.5 35.8 53.5 40.5C53.5 43.8 51.1 46.2 48.2 46.2C45.7 46.2 44 44.3 44 42.1C44 40.1 45.4 38.5 46.4 37.4C46.4 37.4 46.3 39 47.5 39.4C47 36.7 48.5 34.1 48.5 31.5Z"
      fill="url(#hotWave)"
    />
    <circle cx="32" cy="49" r="2.2" fill="#ffffff" opacity="0.9" />
  </svg>
);

const FALLBACK_AC_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 340">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e0f2fe"/>
          <stop offset="100%" stop-color="#f0f9ff"/>
        </linearGradient>
        <linearGradient id="unit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </linearGradient>
      </defs>
      <rect width="640" height="340" rx="22" fill="url(#bg)"/>
      <rect x="65" y="88" width="510" height="145" rx="26" fill="url(#unit)" stroke="#bae6fd" stroke-width="3"/>
      <rect x="95" y="185" width="450" height="22" rx="11" fill="#0f172a"/>
      <rect x="115" y="192" width="410" height="6" rx="3" fill="#38bdf8"/>
      <rect x="470" y="118" width="68" height="28" rx="8" fill="#0284c7"/>
      <text x="504" y="137" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#ffffff" text-anchor="middle">24°C</text>
      <text x="115" y="136" font-family="Arial, sans-serif" font-size="18" font-weight="800" fill="#0f172a">SJENICA FRIGO</text>
      <text x="115" y="156" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#0284c7">INVERTER • GREJANJE DO -25°C</text>
    </svg>
  `);

export default function App() {
  const [filter, setFilter] = useState("all");
  const [showAllAc, setShowAllAc] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 860 : false
  );

  const [selectedAc, setSelectedAc] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const [openServiceId, setOpenServiceId] = useState(null);
  const [serviceStatus, setServiceStatus] = useState({});

  const [roomArea, setRoomArea] = useState(38);
  const [insulation, setInsulation] = useState("good");
  const [purpose, setPurpose] = useState("heating");

  const [contactModel, setContactModel] = useState("");
  const [contactStatus, setContactStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 860;
      setIsMobile(mobile);
      if (!mobile) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const filteredKlime = KLIME_DATA.filter((item) => {
    if (filter === "all") return true;
    return item.category === filter;
  });

  const displayedKlime =
    isMobile && !showAllAc ? filteredKlime.slice(0, 3) : filteredKlime;

  const hasMoreToShow = isMobile && filteredKlime.length > 3;

  const getServiceVisual = (id, index) => {
    if (id === "ugradnja" || index === 0) {
      return { icon: <Wrench size={18} />, theme: "srv-blue" };
    }
    if (id === "servis" || index === 1) {
      return { icon: <Droplets size={18} />, theme: "srv-cyan" };
    }
    if (id === "popravka" || index === 2) {
      return { icon: <Gauge size={18} />, theme: "srv-orange" };
    }
    return { icon: <Truck size={18} />, theme: "srv-emerald" };
  };

  const getRecommendedAc = () => {
    const adjustedArea = insulation === "poor" ? roomArea * 1.2 : roomArea;
    if (purpose === "heating" && adjustedArea <= 52) {
      return KLIME_DATA.find((k) => k.id === "frozzini-x-pro-ifc-12k-inv") || KLIME_DATA[0];
    }
    if (adjustedArea <= 48) {
      return KLIME_DATA.find((k) => k.id === "frozzini-primera-frzinv-12k") || KLIME_DATA[0];
    }
    if (adjustedArea <= 72) {
      return KLIME_DATA.find((k) => k.id === "frozzini-primera-frzinv-18k") || KLIME_DATA[0];
    }
    return KLIME_DATA.find((k) => k.id === "frozzini-breezeless-24k") || KLIME_DATA[0];
  };

  const recommendedAc = getRecommendedAc();

  const sendEmail = async (e, formType, onSuccess) => {
    e.preventDefault();
    setIsSending(true);
    const formData = new FormData(e.target);
    formData.append("access_key", SITE_CONFIG.web3formsKey);
    formData.append("subject", `Novi upit sa sajta Sjenica Frigo — ${formType}`);
    formData.append("from_name", "Sjenica Frigo Web");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        onSuccess("✓ Upit je uspešno poslat! Javićemo vam se u najkraćem roku.");
        e.target.reset();
      } else {
        onSuccess("Proverite Web3Forms ključ u src/config.js ili pošaljite poruku na WhatsApp.");
      }
    } catch {
      onSuccess("Došlo je do greške. Pošaljite poruku direktno na WhatsApp ili pozovite.");
    } finally {
      setIsSending(false);
    }
  };

  const openWhatsapp = (text) => {
    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const openModal = (ac) => {
    setSelectedAc(ac);
    setActiveImageIdx(0);
  };

  const scrollToInquiryWithModel = (modelName) => {
    setSelectedAc(null);
    setContactModel(modelName);
    document.getElementById("upit-forma")?.scrollIntoView({ behavior: "smooth" });
  };

  const featuredAc = KLIME_DATA[0];

  return (
    <div className="app-wrapper">
      {/* TOP BAR — U JEDNOM REDU I KOMPAKTAN NA TELEFONU */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <span>
              <MapPin size={12} /> Sjenica<span className="hide-mobile"> i okolina • Brz izlazak na teren</span>
            </span>
            <span className="hide-mobile"><Clock size={13} /> Pon - Sub: 08:00 - 20:00</span>
          </div>
          <div className="top-bar-right">
            <a href={SITE_CONFIG.phone1Link}><Phone size={11} /> {SITE_CONFIG.phone1Display}</a>
            <span className="sep">|</span>
            <a href={SITE_CONFIG.phone2Link}><Phone size={11} /> {SITE_CONFIG.phone2Display}</a>
          </div>
        </div>
      </div>

      {/* HEADER SA HAMBURGER MENIJEM (3 CRTICE) NA TELEFONU */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" className="brand-logo" onClick={() => setMobileMenuOpen(false)}>
            <SjenicaFrigoLogo />
            <div>
              <span className="brand-title">
                SJENICA <span className="title-accent">FRIGO</span>
              </span>
              <span className="brand-sub">Hlađenje • Grejanje • Servis</span>
            </div>
          </a>

          <nav className="desktop-nav">
            <a href="#katalog">Katalog klima</a>
            <a href="#usluge">Usluge i cene</a>
            <a href="#kalkulator">Kalkulator snage</a>
            <a href="#kontakt">Direktan kontakt</a>
            <a href="#lokacija">Lokacija</a>
          </nav>

          <div className="header-actions">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn insta"
              aria-label="Instagram Sjenica Frigo"
              title="Instagram profil"
            >
              <InstagramIcon />
            </a>
            <a
              href={SITE_CONFIG.kpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn kp"
              aria-label="KupujemProdajem oglas"
              title="KupujemProdajem oglas"
            >
              <KpIcon />
            </a>
            <a href={SITE_CONFIG.phone1Link} className="header-call-btn">
              <Phone size={14} />
              <span>{SITE_CONFIG.phone1Display}</span>
            </a>

            {/* TRI CRTICE ZA MOBILNI MENI */}
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Otvori meni"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* PADUJUĆI MOBILNI MENI */}
        {mobileMenuOpen && (
          <nav className="mobile-dropdown-nav">
            <a href="#katalog" onClick={() => setMobileMenuOpen(false)}>
              <Snowflake size={16} /> Katalog inverter klima ({KLIME_DATA.length})
            </a>
            <a href="#usluge" onClick={() => setMobileMenuOpen(false)}>
              <Wrench size={16} /> Usluge, servis i cenovnik
            </a>
            <a href="#kalkulator" onClick={() => setMobileMenuOpen(false)}>
              <Calculator size={16} /> Kalkulator snage po kvadraturi
            </a>
            <a href="#kontakt" onClick={() => setMobileMenuOpen(false)}>
              <Phone size={16} /> Brzi kontakt (Telefon / WhatsApp)
            </a>
            <a href="#upit-forma" onClick={() => setMobileMenuOpen(false)}>
              <Mail size={16} /> Pošalji upit na email
            </a>
            <a href="#lokacija" onClick={() => setMobileMenuOpen(false)}>
              <MapPin size={16} /> Lokacija i Google Mapa
            </a>
          </nav>
        )}
      </header>

      {/* HERO SEKCIJA — OBE KOLONE U ISTOJ RAVNI DO POSLEDNJEG DUGMETA */}
      <section className="hero-section">
        <div className="hero-glow-1"></div>
        <div className="hero-glow-2"></div>

        <div className="container hero-two-col">
          <div className="hero-left">
            <div className="hero-top-content">
              <div className="hero-pill">
                <Sparkles size={12} /> Ovlašćeni servis — Sjenica
              </div>
              <h1>
                Ugradnja i prodaja klima za <span>sjeničku zimu</span>
              </h1>
              <p className="hero-desc">
                Inverter uređaji sa grejanjem do <strong>-25°C</strong>.
                Besplatna dostava u Sjenici, uredna montaža i garancija.
              </p>
            </div>

            <div className="hero-buttons">
              <a href="#katalog" className="btn-hero-primary">
                <Snowflake size={15} /> Katalog klima
              </a>
              <a href="#usluge" className="btn-hero-glass">
                <Wrench size={15} /> Usluge i cene
              </a>
              <a href={SITE_CONFIG.phone1Link} className="btn-hero-orange">
                <Phone size={15} /> Pozovi {SITE_CONFIG.phone1Display}
              </a>
            </div>

            <div className="hero-trust-row">
              <span><ShieldCheck size={15} /> Garancija na montažu</span>
              <span><Zap size={15} /> Grejanje do -25°C</span>
              <span><Award size={15} /> Ovlašćeni servis</span>
            </div>
          </div>

          <div className="hero-right">
            <div className="featured-card" onClick={() => openModal(featuredAc)}>
              <div className="featured-top-row">
                <span className="featured-tag">
                  <Flame size={12} /> Preporuka za zimu
                </span>
                <span className="featured-energy">A+++</span>
              </div>

              <div className="featured-img-box">
                <img
                  src={featuredAc.images[0]}
                  alt={featuredAc.model}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_AC_SVG;
                  }}
                />
              </div>

              <div className="featured-meta">
                <span className="featured-brand">{featuredAc.brand}</span>
                <h3>{featuredAc.model}</h3>

                <div className="featured-chips">
                  <span><ThermometerSnowflake size={11} /> -25°C</span>
                  <span><Wifi size={11} /> Wi-Fi</span>
                  <span>12K BTU</span>
                </div>
              </div>

              <div className="featured-footer">
                <div>
                  <span className="price-caption">Cena klime</span>
                  <span className="featured-price">{featuredAc.price}</span>
                </div>
                <span className="featured-cta">
                  Detalji <ChevronRight size={13} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRAKA PREDNOSTI ZA DESKTOP */}
      <div className="desktop-highlights-bar">
        <div className="container highlights-grid">
          <div className="highlight-item">
            <ThermometerSnowflake size={20} />
            <div>
              <strong>Pouzdano grejanje zimi</strong>
              <span>Inverter sistemi testirani za niske temperature</span>
            </div>
          </div>
          <div className="highlight-item">
            <Truck size={20} />
            <div>
              <strong>Besplatna dostava u Sjenici</strong>
              <span>Isporuka na kućnu adresu u najkraćem roku</span>
            </div>
          </div>
          <div className="highlight-item">
            <ShieldCheck size={20} />
            <div>
              <strong>Ovlašćena montaža i garancija</strong>
              <span>Uredna ugradnja sa vakumiranjem sistema</span>
            </div>
          </div>
          <div className="highlight-item">
            <Wrench size={20} />
            <div>
              <strong>Kompletan servis i održavanje</strong>
              <span>Godišnje pranje, dezinfekcija i dopuna freona</span>
            </div>
          </div>
        </div>
      </div>

      {/* KATALOG KLIMA — 3 MODELA NA TELEFONU + "PRIKAŽI VIŠE" */}
      <section id="katalog" className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">PONUDA INVERTER UREĐAJA</span>
            <h2>Katalog inverter klima uređaja</h2>
            <p>Kliknite na bilo koji model da vidite više slika, specifikacije i uslove garancije</p>
          </div>

          <div className="filter-bar">
            <button
              className={filter === "all" ? "filter-btn active" : "filter-btn"}
              onClick={() => {
                setFilter("all");
                setShowAllAc(false);
              }}
            >
              Svi modeli ({KLIME_DATA.length})
            </button>
            <button
              className={filter === "winter" ? "filter-btn active" : "filter-btn"}
              onClick={() => {
                setFilter("winter");
                setShowAllAc(false);
              }}
            >
              ❄️ Za jaku zimu (-25°C)
            </button>
            <button
              className={filter === "12btu" ? "filter-btn active" : "filter-btn"}
              onClick={() => {
                setFilter("12btu");
                setShowAllAc(false);
              }}
            >
              12.000 BTU
            </button>
            <button
              className={filter === "18btu" ? "filter-btn active" : "filter-btn"}
              onClick={() => {
                setFilter("18btu");
                setShowAllAc(false);
              }}
            >
              18.000 - 24.000 BTU
            </button>
          </div>

          <div className="ac-grid">
            {displayedKlime.map((ac) => (
              <div key={ac.id} className="ac-card">
                <div className="ac-img-wrap" onClick={() => openModal(ac)}>
                  <span className="ac-badge">{ac.badge}</span>
                  <span className="ac-energy-tag">{ac.energyClass}</span>
                  <img
                    src={ac.images[0]}
                    alt={ac.model}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_AC_SVG;
                    }}
                  />
                </div>
                <div className="ac-body">
                  <span className="ac-brand">{ac.brand}</span>
                  <h3 onClick={() => openModal(ac)}>{ac.model}</h3>

                  <div className="ac-tags-row">
                    <span>{ac.btu}</span>
                    <span>{ac.area}</span>
                  </div>

                  <ul className="ac-mini-specs">
                    <li><CheckCircle2 size={14} /> {ac.heatingLimit}</li>
                    <li><CheckCircle2 size={14} /> Ekološki freon R32</li>
                    <li><CheckCircle2 size={14} /> Garancija uz ovlašćenu montažu</li>
                  </ul>

                  <div className="ac-price-row">
                    <div>
                      <span className="price-label-sm">Cena klime</span>
                      <span className="ac-price">{ac.price}</span>
                    </div>
                    <button className="btn-card-details" onClick={() => openModal(ac)}>
                      Detalji i slike
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {hasMoreToShow && (
            <div className="show-more-wrap">
              <button
                type="button"
                className="btn-show-more"
                onClick={() => setShowAllAc((prev) => !prev)}
              >
                {showAllAc ? (
                  <>
                    Prikaži manje <ChevronUp size={18} />
                  </>
                ) : (
                  <>
                    Prikaži više (još {filteredKlime.length - 3} modela) <ChevronDown size={18} />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* USLUGE I INLINE ZAKAZIVANJE */}
      <section id="usluge" className="section bg-vibrant-tint">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">CENOVNIK RADOVA I SERVISA</span>
            <h2>Katalog usluga i servisa</h2>
            <p>Izaberite uslugu i pošaljite zahtev direktno na kartici — bez prebacivanja na drugu stranicu</p>
          </div>

          <div className="services-grid">
            {USLUGE_DATA.map((srv, idx) => {
              const isOpen = openServiceId === srv.id;
              const visual = getServiceVisual(srv.id, idx);
              return (
                <div key={srv.id} className={`service-card ${isOpen ? "is-open" : ""}`}>
                  <div className="service-top">
                    <span className="service-badge">{srv.badge}</span>
                    <span className="service-price">{srv.price}</span>
                  </div>
                  <h3>
                    <span className={`srv-icon-circle ${visual.theme}`}>{visual.icon}</span>
                    {srv.title}
                  </h3>
                  <p>{srv.desc}</p>

                  <div className="service-actions">
                    <button
                      className={isOpen ? "btn-srv-close" : "btn-srv-book"}
                      onClick={() => {
                        setOpenServiceId(isOpen ? null : srv.id);
                      }}
                    >
                      {isOpen ? "Zatvori formu za zakazivanje" : "Zakaži ovu uslugu ovde →"}
                    </button>
                  </div>

                  {isOpen && (
                    <form
                      className="inline-service-form"
                      onSubmit={(e) =>
                        sendEmail(e, srv.title, (msg) =>
                          setServiceStatus((prev) => ({ ...prev, [srv.id]: msg }))
                        )
                      }
                    >
                      <input type="hidden" name="usluga" value={srv.title} />
                      <div className="inline-form-title">Brzo zakazivanje: {srv.title}</div>
                      <input
                        type="text"
                        name="ime"
                        placeholder="Vaše ime i prezime *"
                        required
                      />
                      <div className="inline-two-inputs">
                        <input
                          type="tel"
                          name="telefon"
                          placeholder="Telefon (npr. 064...) *"
                          required
                        />
                        <input
                          type="text"
                          name="mesto"
                          placeholder="Mesto / selo *"
                          required
                        />
                      </div>
                      <input
                        type="email"
                        name="email"
                        placeholder="Vaš email (opciono, za odgovor)"
                      />
                      <div className="inline-form-btns">
                        <button type="submit" className="btn-submit-mail" disabled={isSending}>
                          <Send size={14} /> {isSending ? "Slanje..." : "Pošalji na mail"}
                        </button>
                        <button
                          type="button"
                          className="btn-whatsapp"
                          onClick={() =>
                            openWhatsapp(`Zdravo Sjenica Frigo, želim da zakažem: ${srv.title}`)
                          }
                        >
                          WhatsApp poruka
                        </button>
                      </div>
                      {serviceStatus[srv.id] && (
                        <p className="form-feedback">{serviceStatus[srv.id]}</p>
                      )}
                    </form>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* KALKULATOR KVADRATURE */}
      <section id="kalkulator" className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">PAMETNI IZBOR KAPACITETA</span>
            <h2>Kalkulator snage klime po kvadraturi</h2>
            <p>Izračunajte tačan BTU kapacitet za grejanje ili hlađenje vašeg prostora u Sjenici</p>
          </div>

          <div className="calc-box">
            <div className="calc-header-strip">
              <div className="calc-header-left">
                <span className="calc-icon-badge"><Calculator size={18} /></span>
                <div>
                  <h3>Konfigurator za sjeničke uslove</h3>
                  <span>Automatski uračunava zimske minuse na Pešteru</span>
                </div>
              </div>
              <span className="calc-live-tag">● Uživo proračun</span>
            </div>

            <div className="calc-body-grid">
              <div className="calc-left">
                <div className="calc-control">
                  <div className="calc-label-row">
                    <span>Površina prostorije:</span>
                    <strong className="area-value">{roomArea} m²</strong>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="90"
                    value={roomArea}
                    onChange={(e) => setRoomArea(Number(e.target.value))}
                  />
                  <div className="range-marks">
                    <span>15 m² (soba)</span>
                    <span>45 m² (stan)</span>
                    <span>90 m² (lokal / sprat)</span>
                  </div>
                </div>

                <div className="calc-control">
                  <label>Glavna namena uređaja:</label>
                  <div className="calc-pills">
                    <button
                      type="button"
                      className={purpose === "heating" ? "pill active-orange" : "pill"}
                      onClick={() => setPurpose("heating")}
                    >
                      🔥 Glavno grejanje zimi (-25°C)
                    </button>
                    <button
                      type="button"
                      className={purpose === "cooling" ? "pill active" : "pill"}
                      onClick={() => setPurpose("cooling")}
                    >
                      ❄️ Hlađenje i dogrevanje
                    </button>
                  </div>
                </div>

                <div className="calc-control">
                  <label>Izolacija objekta:</label>
                  <div className="calc-pills">
                    <button
                      type="button"
                      className={insulation === "good" ? "pill active" : "pill"}
                      onClick={() => setInsulation("good")}
                    >
                      Dobra izolacija / PVC stolarija
                    </button>
                    <button
                      type="button"
                      className={insulation === "poor" ? "pill active" : "pill"}
                      onClick={() => setInsulation("poor")}
                    >
                      Slabija izolacija / starija gradnja
                    </button>
                  </div>
                </div>
              </div>

              {recommendedAc && (
                <div className="calc-result">
                  <span className="rec-label">PREPORUČENI MODEL ZA {roomArea} m²</span>
                  <h3>{recommendedAc.model}</h3>
                  <p className="rec-spec">
                    {recommendedAc.btu} • {recommendedAc.heatingLimit}
                  </p>
                  <div className="rec-price">{recommendedAc.price}</div>
                  <div className="rec-btns">
                    <button className="btn-hero-primary" onClick={() => openModal(recommendedAc)}>
                      Pogledaj slike i garanciju
                    </button>
                    <button
                      className="btn-whatsapp"
                      onClick={() =>
                        openWhatsapp(
                          `Zdravo Sjenica Frigo, kalkulator mi je preporučio ${recommendedAc.model} za ${roomArea} m².`
                        )
                      }
                    >
                      Pošalji upit na WhatsApp
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ODVOJEN KONTAKT (TELEFON / WHATSAPP) I SLANJE UPITA NA EMAIL + MAPA */}
      <section id="kontakt" className="section bg-vibrant-tint">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">TU SMO ZA VAS</span>
            <h2>Kontaktirajte nas ili pošaljite upit</h2>
            <p>Izaberite najbrži način komunikacije — direktni poziv, WhatsApp poruka ili zvanični upit na email</p>
          </div>

          <div className="contact-split-grid">
            {/* 1. ODVOJEN BLOK: DIREKTAN KONTAKT TELEFONOM I WHATSAPP */}
            <div className="direct-contact-card">
              <div className="card-badge-row">
                <span className="badge-instant">⚡ Najbrži odgovor</span>
                <span className="badge-hours"><Clock size={12} /> 08:00 - 20:00</span>
              </div>
              <h3>Pozovite nas ili pišite na WhatsApp</h3>
              <p>
                Za hitne intervencije, dogovor oko termina montaže i brze informacije o stanju klima uređaja u Sjenici:
              </p>

              <div className="big-contact-actions">
                <a href={SITE_CONFIG.phone1Link} className="big-phone-btn primary">
                  <div className="icon-circle"><Phone size={20} /></div>
                  <div>
                    <span className="btn-sub">Pozovi odmah (Linija 1)</span>
                    <strong>{SITE_CONFIG.phone1Display}</strong>
                  </div>
                </a>

                <a href={SITE_CONFIG.phone2Link} className="big-phone-btn secondary">
                  <div className="icon-circle"><Phone size={20} /></div>
                  <div>
                    <span className="btn-sub">Pozovi odmah (Linija 2)</span>
                    <strong>{SITE_CONFIG.phone2Display}</strong>
                  </div>
                </a>

                <button
                  type="button"
                  className="big-wa-btn"
                  onClick={() =>
                    openWhatsapp(
                      `Zdravo Sjenica Frigo! Zanima me: ${contactModel || "kupovina / ugradnja klime"}`
                    )
                  }
                >
                  <div className="icon-circle"><MessageCircle size={21} /></div>
                  <div>
                    <span className="btn-sub">Pošalji sliku prostora ili pitanje</span>
                    <strong>WhatsApp brza poruka</strong>
                  </div>
                </button>
              </div>

              <div className="direct-social-strip">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="strip-link insta"
                >
                  <InstagramIcon /> Instagram radovi
                </a>
                <a
                  href={SITE_CONFIG.kpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="strip-link kp"
                >
                  <KpIcon /> KupujemProdajem oglasi
                </a>
              </div>
            </div>

            {/* 2. ODVOJEN BLOK: FORMA ZA SLANJE UPITA NA EMAIL */}
            <div id="upit-forma" className="email-inquiry-card">
              <div className="card-badge-row">
                <span className="badge-email"><Mail size={12} /> Zvanična ponuda</span>
              </div>
              <h3>Pošaljite upit na email</h3>
              <p>
                Popunite kratak formular i poslaćemo vam detaljnu ponudu za uređaj ili ugradnju na vaš email.
              </p>

              <form
                className="main-contact-form"
                onSubmit={(e) => sendEmail(e, "Opšti upit / Ponuda", setContactStatus)}
              >
                <input type="text" name="ime" placeholder="Vaše ime i prezime *" required />
                <div className="inline-two-inputs">
                  <input type="tel" name="telefon" placeholder="Broj telefona *" required />
                  <input type="email" name="email" placeholder="Vaš email *" required />
                </div>
                <select
                  name="model"
                  value={contactModel}
                  onChange={(e) => setContactModel(e.target.value)}
                >
                  <option value="">Izaberite model klime ili uslugu (opciono)</option>
                  {KLIME_DATA.map((k) => (
                    <option key={k.id} value={k.model}>
                      {k.model} ({k.price})
                    </option>
                  ))}
                  <option value="Ugradnja klima uređaja">Ugradnja klima uređaja</option>
                  <option value="Godišnji servis i pranje">Godišnji servis i pranje</option>
                </select>
                <textarea
                  name="poruka"
                  rows="3"
                  placeholder="Napišite kvadraturu prostorije, mesto ugradnje ili pitanje..."
                  required
                ></textarea>

                <button type="submit" className="btn-email-only-submit" disabled={isSending}>
                  <Send size={16} /> {isSending ? "Slanje upita..." : "Pošalji upit na email"}
                </button>
                {contactStatus && <p className="form-feedback">{contactStatus}</p>}
              </form>
            </div>
          </div>

          {/* LOKACIJA — ŠIROKA GOOGLE MAPA ISPOD */}
          <div id="lokacija" className="map-card-wide">
            <div className="map-header">
              <div>
                <span className="section-kicker">GDE SE NALAZIMO</span>
                <h3>Sjenica Frigo — Lokacija i teren</h3>
                <p>Sjenica • Terenski rad na celoj teritoriji opštine Sjenica i Peštera</p>
              </div>
              <a
                href={SITE_CONFIG.mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-card-details"
              >
                Otvori u Google Mapama <ExternalLink size={14} />
              </a>
            </div>
            <iframe
              title="Sjenica Frigo Google Mapa"
              src={SITE_CONFIG.mapsEmbedUrl}
              width="100%"
              height="320"
              style={{ border: 0, borderRadius: "14px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* OPTIMIZOVAN FOOTER */}
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-col footer-col-brand">
            <div className="footer-brand">
              <SjenicaFrigoLogo />
              <div>
                <strong>SJENICA FRIGO</strong>
                <span>Hlađenje • Grejanje • Servis</span>
              </div>
            </div>
            <p className="footer-about">
              Ovlašćena prodaja, ugradnja i servis Frozzini inverter klima uređaja u Sjenici i na Pešteru.
            </p>
          </div>

          <div className="footer-col">
            <h4>Brzi linkovi</h4>
            <ul className="footer-nav-list">
              <li><a href="#katalog">Katalog klima</a></li>
              <li><a href="#usluge">Usluge i cene</a></li>
              <li><a href="#kalkulator">Kalkulator snage</a></li>
              <li><a href="#lokacija">Lokacija</a></li>
              <li><a href="#kontakt">Kontakt</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Kontakt</h4>
            <ul className="footer-contact-list">
              <li>
                <a href={SITE_CONFIG.phone1Link}>
                  <Phone size={13} /> {SITE_CONFIG.phone1Display}
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.phone2Link}>
                  <Phone size={13} /> {SITE_CONFIG.phone2Display}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-wa-link"
                  onClick={() => openWhatsapp("Zdravo Sjenica Frigo, potrebna mi je informacija.")}
                >
                  <MessageCircle size={13} /> WhatsApp
                </button>
              </li>
              <li>
                <a href={SITE_CONFIG.mapsDirectUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin size={13} /> Sjenica
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-col-social">
            <h4>Pratite nas i oglasi</h4>
            <div className="footer-social-cards">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-pill insta"
              >
                <InstagramIcon /> Instagram
              </a>
              <a
                href={SITE_CONFIG.kpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-pill kp"
              >
                <KpIcon /> KupujemProdajem
              </a>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Sjenica Frigo. Sva prava zadržana.</span>
          <span>Sjenica • Prodaja i montaža klima</span>
        </div>
      </footer>

    

      {/* MODAL SA VIŠE SLIKA I GARANCIJOM */}
      {selectedAc && (
        <div className="modal-backdrop" onClick={() => setSelectedAc(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedAc(null)}>
              <X size={20} />
            </button>

            <div className="modal-grid">
              <div className="modal-gallery">
                <img
                  src={selectedAc.images[activeImageIdx] || selectedAc.images[0]}
                  alt={selectedAc.model}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_AC_SVG;
                  }}
                  className="modal-main-img"
                />
                {selectedAc.images.length > 1 && (
                  <div className="modal-thumbs">
                    {selectedAc.images.map((imgSrc, idx) => (
                      <img
                        key={idx}
                        src={imgSrc}
                        alt={`Prikaz ${idx + 1}`}
                        className={idx === activeImageIdx ? "thumb active" : "thumb"}
                        onClick={() => setActiveImageIdx(idx)}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_AC_SVG;
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="modal-info">
                <span className="ac-brand">{selectedAc.brand}</span>
                <h2>{selectedAc.model}</h2>
                <div className="modal-price">{selectedAc.price}</div>
                <p className="modal-desc">{selectedAc.description}</p>

                <div className="warranty-box">
                  <ShieldCheck size={22} className="shrink-0" />
                  <div>
                    <strong>Garancija i ovlašćena montaža:</strong>
                    <p>{selectedAc.warranty}</p>
                  </div>
                </div>

                <ul className="modal-specs-list">
                  {selectedAc.specs.map((sp, i) => (
                    <li key={i}>
                      <CheckCircle2 size={15} /> <span>{sp.label}:</span>{" "}
                      <strong>{sp.value}</strong>
                    </li>
                  ))}
                </ul>

                <div className="modal-actions">
                  <button
                    className="btn-hero-primary"
                    onClick={() => scrollToInquiryWithModel(selectedAc.model)}
                  >
                    Pošalji upit na mail
                  </button>
                  <button
                    className="btn-whatsapp"
                    onClick={() =>
                      openWhatsapp(
                        `Zdravo Sjenica Frigo, zanima me ${selectedAc.model} (${selectedAc.price}).`
                      )
                    }
                  >
                    Pitaj na WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}