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
  Send,
  ExternalLink,
  Calculator,
  Clock,
  ThermometerSnowflake,
  Wifi,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Droplets,
  Gauge,
  Truck,
  MessageCircle,
  Mail,
  Award,
  Headphones
} from "lucide-react";
import { SITE_CONFIG } from "./config";
import { KLIME_DATA, USLUGE_DATA } from "./klimeData";
import "./App.css";

const InstagramIcon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const SjenicaFrigoLogo = () => (
  <img
    src="/slike/sjenicafrigo.jpg"
    alt="Sjenica Frigo logo"
    className="sf-custom-logo"
  />
);

const FALLBACK_AC_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="#f1f5f9"/>
      <rect x="60" y="210" width="480" height="150" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
      <rect x="90" y="315" width="420" height="18" rx="6" fill="#0f172a"/>
      <rect x="110" y="321" width="380" height="5" rx="2.5" fill="#0284c7"/>
      <text x="105" y="265" font-family="sans-serif" font-size="22" font-weight="800" fill="#0f172a">SJENICA FRIGO</text>
      <text x="105" y="290" font-family="sans-serif" font-size="14" font-weight="600" fill="#0284c7">Inverter klima uređaj</text>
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

  const getServiceIcon = (id, index) => {
    if (id === "ugradnja" || index === 0) {
      return (
        <span className="srv-icon-circle srv-blue">
          <Wrench size={18} />
        </span>
      );
    }
    if (id === "servis" || index === 1) {
      return (
        <span className="srv-icon-circle srv-cyan">
          <Droplets size={18} />
        </span>
      );
    }
    if (id === "popravka" || index === 2) {
      return (
        <span className="srv-icon-circle srv-orange">
          <Gauge size={18} />
        </span>
      );
    }
    return (
      <span className="srv-icon-circle srv-emerald">
        <Truck size={18} />
      </span>
    );
  };

  const getRecommendedAc = () => {
    const adjustedArea = insulation === "poor" ? roomArea * 1.2 : roomArea;
    if (purpose === "heating" && adjustedArea <= 50) {
      return (
        KLIME_DATA.find((k) => k.id === "frozzini-x-pro-ifc-12k-inv") ||
        KLIME_DATA[0]
      );
    }
    if (adjustedArea <= 45) {
      return (
        KLIME_DATA.find((k) => k.id === "frozzini-breezeless-12k") ||
        KLIME_DATA[0]
      );
    }
    if (adjustedArea <= 70) {
      return (
        KLIME_DATA.find((k) => k.id === "frozzini-breezeless-18k") ||
        KLIME_DATA[0]
      );
    }
    return (
      KLIME_DATA.find((k) => k.id === "frozzini-breezeless-24k") ||
      KLIME_DATA[0]
    );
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
        onSuccess("Upit je uspešno poslat! Javićemo vam se u najkraćem roku.");
        e.target.reset();
      } else {
        onSuccess(
          "Slanje nije uspelo. Pozovite nas direktno ili pošaljite poruku na WhatsApp."
        );
      }
    } catch {
      onSuccess(
        "Greška u vezi. Kontaktirajte nas telefonom ili putem WhatsApp poruke."
      );
    } finally {
      setIsSending(false);
    }
  };

  const openWhatsapp = (text) => {
    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const openModal = (ac) => {
    setSelectedAc(ac);
    setActiveImageIdx(0);
  };

  const scrollToInquiryWithModel = (modelName) => {
    setSelectedAc(null);
    setContactModel(modelName);
    document
      .getElementById("upit-forma")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const featuredAc = KLIME_DATA[0];

  return (
    <div className="app-wrapper">
      {/* HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#"
            className="brand-logo"
            onClick={() => setMobileMenuOpen(false)}
          >
            <SjenicaFrigoLogo />
            <div className="brand-text-wrap">
              <span className="brand-title">
                Sjenica <span className="title-accent">Frigo</span>
              </span>
              <span className="brand-sub">Klimatizacija • Grejanje • Servis</span>
            </div>
          </a>

          <nav className="desktop-nav">
            <a href="#katalog">Katalog klima</a>
            <a href="#usluge">Usluge i cenovnik</a>
            <a href="#kalkulator">Kalkulator snage</a>
            <a href="#kontakt">Kontakt</a>
            <a href="#lokacija">Lokacija</a>
          </nav>

          <div className="header-actions">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn insta"
              aria-label="Instagram"
              title="Instagram profil"
            >
              <InstagramIcon />
            </a>

            <a href={SITE_CONFIG.phone1Link} className="header-call-btn">
              <Phone size={14} />
              <span>{SITE_CONFIG.phone1Display}</span>
            </a>

            <button
              type="button"
              className={`mobile-menu-btn ${mobileMenuOpen ? "is-open" : ""}`}
              aria-label="Otvori meni"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <span className="hamburger-lines" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
              </span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="mobile-dropdown-nav">
            <a href="#katalog" onClick={() => setMobileMenuOpen(false)}>
              <span className="mob-nav-left">
                <span className="mob-nav-icon">
                  <Snowflake size={17} />
                </span>
                <span>Katalog inverter klima ({KLIME_DATA.length})</span>
              </span>
              <ChevronRight size={16} className="mob-nav-arrow" />
            </a>
            <a href="#usluge" onClick={() => setMobileMenuOpen(false)}>
              <span className="mob-nav-left">
                <span className="mob-nav-icon">
                  <Wrench size={17} />
                </span>
                <span>Usluge montaže i servisa</span>
              </span>
              <ChevronRight size={16} className="mob-nav-arrow" />
            </a>
            <a href="#kalkulator" onClick={() => setMobileMenuOpen(false)}>
              <span className="mob-nav-left">
                <span className="mob-nav-icon">
                  <Calculator size={17} />
                </span>
                <span>Kalkulator snage po kvadraturi</span>
              </span>
              <ChevronRight size={16} className="mob-nav-arrow" />
            </a>
            <a href="#kontakt" onClick={() => setMobileMenuOpen(false)}>
              <span className="mob-nav-left">
                <span className="mob-nav-icon">
                  <Phone size={17} />
                </span>
                <span>Direktan kontakt (Telefon / WhatsApp)</span>
              </span>
              <ChevronRight size={16} className="mob-nav-arrow" />
            </a>
            <a href="#upit-forma" onClick={() => setMobileMenuOpen(false)}>
              <span className="mob-nav-left">
                <span className="mob-nav-icon">
                  <Mail size={17} />
                </span>
                <span>Pošalji upit na email</span>
              </span>
              <ChevronRight size={16} className="mob-nav-arrow" />
            </a>
            <a href="#lokacija" onClick={() => setMobileMenuOpen(false)}>
              <span className="mob-nav-left">
                <span className="mob-nav-icon">
                  <MapPin size={17} />
                </span>
                <span>Lokacija i Google Mapa</span>
              </span>
              <ChevronRight size={16} className="mob-nav-arrow" />
            </a>

            <div className="mobile-menu-footer">
              <a
                href={SITE_CONFIG.phone1Link}
                className="mobile-menu-call-cta"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Phone size={16} /> Pozovi odmah: {SITE_CONFIG.phone1Display}
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* HERO SEKCIJA */}
      <section className="hero-section">
        <div className="hero-glow-1"></div>
        <div className="hero-glow-2"></div>

        <div className="container hero-two-col">
          <div className="hero-left">
            <div>
              <div className="hero-pill">
                <ThermometerSnowflake size={14} />
                <span>Prodaja, ugradnja i servis u Sjenici</span>
              </div>

              <h1>
                Pouzdan inverter za{" "}
                <span>grejanje zimi i hlađenje leti.</span>
              </h1>

              <p className="hero-desc">
                Frozzini inverter klima uređaji prilagođeni sjeničkoj klimi.
                Besplatna dostava u Sjenici, stručna montaža i overena
                garancija.
              </p>

              <div className="hero-buttons">
                <a href="#katalog" className="btn-hero-primary">
                  Pogledaj katalog
                </a>
                <a href="#usluge" className="btn-hero-glass">
                  Usluge i cenovnik
                </a>
                <a href={SITE_CONFIG.phone1Link} className="btn-hero-orange">
                  <Phone size={15} /> Pozovi {SITE_CONFIG.phone1Display}
                </a>
              </div>
            </div>

            <div className="hero-trust-row">
              <span>
                <CheckCircle2 size={15} /> Ovlašćena montaža
              </span>
              <span>
                <CheckCircle2 size={15} /> Besplatna dostava u Sjenici
              </span>
              <span>
                <CheckCircle2 size={15} /> Produžena garancija
              </span>
            </div>
          </div>

          <div className="hero-right">
            <article
              className="featured-card"
              onClick={() => openModal(featuredAc)}
            >
              <div className="featured-top-row">
                <span className="featured-tag">
                  <Flame size={12} /> Preporuka za zimu
                </span>
                <span className="featured-energy">{featuredAc.energyClass}</span>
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
                  <span>
                    <Snowflake size={12} /> {featuredAc.btu}
                  </span>
                  <span>
                    <Wifi size={12} /> Wi-Fi kontrola
                  </span>
                </div>
              </div>

              <div className="featured-footer">
                <div>
                  <span className="price-caption">Cena uređaja</span>
                  <span className="featured-price">{featuredAc.price}</span>
                </div>
                <span className="featured-cta">
                  Detalji i slike <ChevronRight size={15} />
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* TRAKA PREDNOSTI ZA DESKTOP */}
      <div className="desktop-highlights-bar">
        <div className="container highlights-grid">
          <div className="highlight-item">
            <Truck size={22} />
            <div>
              <strong>Besplatna dostava</strong>
              <span>Na teritoriji Sjenice i okoline</span>
            </div>
          </div>
          <div className="highlight-item">
            <ShieldCheck size={22} />
            <div>
              <strong>Overena garancija</strong>
              <span>Uz stručnu montažu i godišnji servis</span>
            </div>
          </div>
          <div className="highlight-item">
            <Award size={22} />
            <div>
              <strong>Frozzini inverter serija</strong>
              <span>Ekološki freon R32 i niska potrošnja</span>
            </div>
          </div>
          <div className="highlight-item">
            <Headphones size={22} />
            <div>
              <strong>Brza podrška na terenu</strong>
              <span>Montaža, servis i dopuna freona</span>
            </div>
          </div>
        </div>
      </div>

      {/* KATALOG INVERTER KLIMA */}
      <section id="katalog" className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">PONUDA UREĐAJA</span>
            <h2>Katalog inverter klima</h2>
            <p>
              Kliknite na bilo koji uređaj da vidite sve fotografije, detaljne
              specifikacije i uslove garancije.
            </p>
          </div>

          <div className="filter-bar">
            <button
              type="button"
              className={filter === "all" ? "filter-btn active" : "filter-btn"}
              onClick={() => {
                setFilter("all");
                setShowAllAc(false);
              }}
            >
              Svi modeli ({KLIME_DATA.length})
            </button>
            <button
              type="button"
              className={
                filter === "winter" ? "filter-btn active" : "filter-btn"
              }
              onClick={() => {
                setFilter("winter");
                setShowAllAc(false);
              }}
            >
              Za grejanje zimi
            </button>
            <button
              type="button"
              className={
                filter === "12btu" ? "filter-btn active" : "filter-btn"
              }
              onClick={() => {
                setFilter("12btu");
                setShowAllAc(false);
              }}
            >
              12.000 BTU
            </button>
            <button
              type="button"
              className={
                filter === "18btu" ? "filter-btn active" : "filter-btn"
              }
              onClick={() => {
                setFilter("18btu");
                setShowAllAc(false);
              }}
            >
              18.000 – 24.000 BTU
            </button>
          </div>

          <div className="ac-grid">
            {displayedKlime.map((ac) => (
              <article key={ac.id} className="ac-card">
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
                    <li>
                      <CheckCircle2 size={14} /> {ac.heatingLimit}
                    </li>
                    <li>
                      <CheckCircle2 size={14} /> Ekološki freon R32
                    </li>
                    <li>
                      <CheckCircle2 size={14} /> Pisana garancija uz ugradnju
                    </li>
                  </ul>

                  <div className="ac-price-row">
                    <div>
                      <span className="price-label-sm">Cena klime</span>
                      <span className="ac-price">{ac.price}</span>
                    </div>
                    <button
                      type="button"
                      className="btn-card-details"
                      onClick={() => openModal(ac)}
                    >
                      Detalji i slike <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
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
                    Prikaži manje <ChevronUp size={17} />
                  </>
                ) : (
                  <>
                    Prikaži više (još {filteredKlime.length - 3} modela){" "}
                    <ChevronDown size={17} />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* USLUGE I CENOVNIK */}
      <section id="usluge" className="section bg-vibrant-tint">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">MONTAŽA I SERVIS</span>
            <h2>Usluge i cenovnik</h2>
            <p>
              Kliknite na dugme za zakazivanje da odmah pošaljete zahtev na
              email ili putem WhatsApp poruke.
            </p>
          </div>

          <div className="services-grid">
            {USLUGE_DATA.map((srv, idx) => {
              const isOpen = openServiceId === srv.id;
              return (
                <div
                  key={srv.id}
                  className={`service-card ${isOpen ? "is-open" : ""}`}
                >
                  <div className="service-top">
                    <span className="service-badge">{srv.badge}</span>
                    <span className="service-price">{srv.price}</span>
                  </div>

                  <h3>
                    {getServiceIcon(srv.id, idx)}
                    <span>{srv.title}</span>
                  </h3>

                  <p>{srv.desc}</p>

                  <button
                    type="button"
                    className={isOpen ? "btn-srv-close" : "btn-srv-book"}
                    onClick={() => setOpenServiceId(isOpen ? null : srv.id)}
                  >
                    {isOpen ? "Zatvori formu" : "Zakaži ovu uslugu"}
                  </button>

                  {isOpen && (
                    <form
                      className="inline-service-form"
                      onSubmit={(e) =>
                        sendEmail(e, srv.title, (msg) =>
                          setServiceStatus((prev) => ({
                            ...prev,
                            [srv.id]: msg
                          }))
                        )
                      }
                    >
                      <div className="inline-form-title">
                        Zakazivanje: {srv.title}
                      </div>
                      <input type="hidden" name="usluga" value={srv.title} />
                      <input
                        type="text"
                        name="ime"
                        placeholder="Ime i prezime *"
                        required
                      />
                      <div className="inline-two-inputs">
                        <input
                          type="tel"
                          name="telefon"
                          placeholder="Telefon *"
                          required
                        />
                        <input
                          type="text"
                          name="mesto"
                          placeholder="Mesto / Ulica *"
                          required
                        />
                      </div>

                      <div className="inline-form-btns">
                        <button
                          type="submit"
                          className="btn-submit-mail"
                          disabled={isSending}
                        >
                          <Send size={14} />{" "}
                          {isSending ? "Slanje..." : "Pošalji na mail"}
                        </button>
                        <button
                          type="button"
                          className="btn-whatsapp"
                          onClick={() =>
                            openWhatsapp(
                              `Zdravo Sjenica Frigo, želim da zakažem: ${srv.title}`
                            )
                          }
                        >
                          <MessageCircle size={15} /> WhatsApp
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

      {/* KALKULATOR SNAGE */}
      <section id="kalkulator" className="section">
        <div className="container">
          <div className="calc-box">
            <div className="calc-header-strip">
              <div className="calc-header-left">
                <span className="calc-icon-badge">
                  <Calculator size={19} />
                </span>
                <div>
                  <h3>Kalkulator snage klima uređaja</h3>
                  <span>
                    Odredite odgovarajući kapacitet za vaš prostor u Sjenici
                  </span>
                </div>
              </div>
              <span className="calc-live-tag">Preporuka u realnom vremenu</span>
            </div>

            <div className="calc-body-grid">
              <div>
                <div className="calc-control">
                  <div className="calc-label-row">
                    <span>Površina prostorije:</span>
                    <strong className="area-value">{roomArea} m²</strong>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="95"
                    value={roomArea}
                    onChange={(e) => setRoomArea(Number(e.target.value))}
                  />
                  <div className="range-marks">
                    <span>15 m²</span>
                    <span>50 m²</span>
                    <span>95 m²</span>
                  </div>
                </div>

                <div className="calc-control">
                  <label>Glavna namena uređaja:</label>
                  <div className="calc-pills">
                    <button
                      type="button"
                      className={
                        purpose === "heating" ? "pill active-orange" : "pill"
                      }
                      onClick={() => setPurpose("heating")}
                    >
                      Grejanje zimi i hlađenje leti
                    </button>
                    <button
                      type="button"
                      className={purpose === "cooling" ? "pill active" : "pill"}
                      onClick={() => setPurpose("cooling")}
                    >
                      Pretežno hlađenje i prelazni period
                    </button>
                  </div>
                </div>

                <div className="calc-control">
                  <label>Izolacija objekta:</label>
                  <div className="calc-pills">
                    <button
                      type="button"
                      className={
                        insulation === "good" ? "pill active" : "pill"
                      }
                      onClick={() => setInsulation("good")}
                    >
                      Dobra izolacija / PVC stolarija
                    </button>
                    <button
                      type="button"
                      className={
                        insulation === "poor" ? "pill active" : "pill"
                      }
                      onClick={() => setInsulation("poor")}
                    >
                      Slabija izolacija / starija gradnja
                    </button>
                  </div>
                </div>
              </div>

              {recommendedAc && (
                <div className="calc-result">
                  <span className="rec-label">
                    Preporučen model za {roomArea} m²
                  </span>
                  <h3>{recommendedAc.model}</h3>
                  <p className="rec-spec">
                    {recommendedAc.btu} • {recommendedAc.heatingLimit}
                  </p>
                  <div className="rec-price">{recommendedAc.price}</div>

                  <div className="rec-btns">
                    <button
                      type="button"
                      className="btn-hero-primary"
                      onClick={() => openModal(recommendedAc)}
                    >
                      Pogledaj slike i garanciju
                    </button>
                    <button
                      type="button"
                      className="btn-whatsapp"
                      onClick={() =>
                        openWhatsapp(
                          `Zdravo Sjenica Frigo, kalkulator mi je preporučio ${recommendedAc.model} za ${roomArea} m².`
                        )
                      }
                    >
                      <MessageCircle size={15} /> Pitaj na WhatsApp
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* KONTAKT I LOKACIJA */}
      <section id="kontakt" className="section bg-vibrant-tint">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">KONTAKT</span>
            <h2>Kontakt i slanje upita</h2>
            <p>
              Pozovite nas direktno za brz dogovor ili pošaljite upit sa
              kvadraturom na email.
            </p>
          </div>

          <div className="contact-split-grid">
            {/* DIREKTAN KONTAKT */}
            <div className="direct-contact-card">
              <div className="card-badge-row">
                <span className="badge-instant">Brz odgovor</span>
                <span className="badge-hours">
                  <Clock size={12} /> Pon–Sub 08:00–20:00
                </span>
              </div>

              <h3>Direktan kontakt</h3>
              <p>
                Pozovite nas ili pošaljite WhatsApp poruku za informacije o
                modelima, ceni montaže i slobodnim terminima u Sjenici:
              </p>

              <div className="big-contact-actions">
                <a
                  href={SITE_CONFIG.phone1Link}
                  className="big-phone-btn primary"
                >
                  <div className="icon-circle">
                    <Phone size={19} />
                  </div>
                  <div>
                    <span className="btn-sub">Pozovi odmah</span>
                    <strong>{SITE_CONFIG.phone1Display}</strong>
                  </div>
                </a>

                <button
                  type="button"
                  className="big-wa-btn"
                  onClick={() =>
                    openWhatsapp(
                      `Zdravo Sjenica Frigo! Zanima me: ${
                        contactModel || "kupovina / ugradnja klime"
                      }`
                    )
                  }
                >
                  <div className="icon-circle">
                    <MessageCircle size={19} />
                  </div>
                  <div>
                    <span className="btn-sub">WhatsApp poruka</span>
                    <strong>Pošaljite poruku odmah</strong>
                  </div>
                </button>
              </div>

              <div
                className="direct-social-strip"
                style={{ gridTemplateColumns: "1fr" }}
              >
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="strip-link insta"
                >
                  <InstagramIcon /> Pratite nas na Instagramu
                </a>
              </div>
            </div>

            {/* EMAIL UPIT */}
            <div id="upit-forma" className="email-inquiry-card">
              <div className="card-badge-row">
                <span className="badge-email">
                  <Mail size={12} /> Ponuda na email
                </span>
              </div>

              <h3>Pošaljite upit na email</h3>
              <p>
                Unesite osnovne podatke i kvadraturu prostorije — odgovaramo sa
                konkretnom ponudom.
              </p>

              <form
                className="main-contact-form"
                onSubmit={(e) =>
                  sendEmail(e, "Opšti upit / Ponuda", setContactStatus)
                }
              >
                <input
                  type="text"
                  name="ime"
                  placeholder="Ime i prezime *"
                  required
                />
                <div className="inline-two-inputs">
                  <input
                    type="tel"
                    name="telefon"
                    placeholder="Telefon *"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Vaš email *"
                    required
                  />
                </div>
                <select
                  name="model"
                  value={contactModel}
                  onChange={(e) => setContactModel(e.target.value)}
                >
                  <option value="">
                    Izaberite model klime ili uslugu (opciono)
                  </option>
                  {KLIME_DATA.map((k) => (
                    <option key={k.id} value={k.model}>
                      {k.model} ({k.price})
                    </option>
                  ))}
                  <option value="Ugradnja klima uređaja">
                    Ugradnja klima uređaja
                  </option>
                  <option value="Godišnji servis i pranje">
                    Godišnji servis i pranje
                  </option>
                </select>
                <textarea
                  name="poruka"
                  rows="3"
                  placeholder="Kvadratura prostorije, mesto ugradnje ili pitanje..."
                  required
                ></textarea>

                <button
                  type="submit"
                  className="btn-email-only-submit"
                  disabled={isSending}
                >
                  <Send size={15} />{" "}
                  {isSending ? "Slanje upita..." : "Pošalji upit na email"}
                </button>
                {contactStatus && (
                  <p className="form-feedback">{contactStatus}</p>
                )}
              </form>
            </div>
          </div>

          {/* GOOGLE MAPA */}
          <div id="lokacija" className="map-card-wide">
            <div className="map-header">
              <div>
                <h3>Lokacija i teren rada</h3>
                <p>
                  Sjenica • Prodaja, montaža i servis na teritoriji opštine
                  Sjenica i Zlatiborskog okruga
                </p>
              </div>
              <a
                href={SITE_CONFIG.mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-card-details"
              >
                Otvori Google Mape <ExternalLink size={14} />
              </a>
            </div>
            <iframe
              title="Sjenica Frigo Google Mapa"
              src={SITE_CONFIG.mapsEmbedUrl}
              width="100%"
              height="320"
              style={{ border: 0, borderRadius: "12px", display: "block" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-col-brand">
            <div className="footer-brand">
              <SjenicaFrigoLogo />
              <div>
                <strong>Sjenica Frigo</strong>
                <span>Klimatizacija • Grejanje • Servis</span>
              </div>
            </div>
            <p className="footer-about">
              Prodaja, profesionalna ugradnja i redovan servis Frozzini inverter
              klima uređaja u Sjenici.
            </p>
          </div>

          <div className="footer-col">
            <h4>Navigacija</h4>
            <ul className="footer-nav-list">
              <li>
                <a href="#katalog">Katalog klima</a>
              </li>
              <li>
                <a href="#usluge">Usluge i cenovnik</a>
              </li>
              <li>
                <a href="#kalkulator">Kalkulator snage</a>
              </li>
              <li>
                <a href="#kontakt">Kontakt</a>
              </li>
              <li>
                <a href="#lokacija">Lokacija</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Kontakt</h4>
            <ul className="footer-contact-list">
              <li>
                <a href={SITE_CONFIG.phone1Link}>
                  <Phone size={14} /> {SITE_CONFIG.phone1Display}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-wa-link"
                  onClick={() =>
                    openWhatsapp(
                      "Zdravo Sjenica Frigo, potrebna mi je informacija."
                    )
                  }
                >
                  <MessageCircle size={14} /> WhatsApp poruka
                </button>
              </li>
              <li>
                <span>
                  <MapPin size={14} /> Sjenica, Srbija
                </span>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-col-social">
            <h4>Društvene mreže</h4>
            <div
              className="footer-social-cards"
              style={{ gridTemplateColumns: "1fr" }}
            >
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-pill insta"
              >
                <InstagramIcon /> Instagram profil
              </a>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Sjenica Frigo</span>
          <span>Sjenica • Prodaja i montaža inverter klima</span>
          <span>Made by Ahmet</span>
        </div>
      </footer>

      {/* MODAL DETALJI PROIZVODA */}
      {selectedAc && (
        <div className="modal-backdrop" onClick={() => setSelectedAc(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Zatvori"
              onClick={() => setSelectedAc(null)}
            >
              <X size={20} />
            </button>

            <div className="modal-grid">
              <div>
                <img
                  src={selectedAc.images[activeImageIdx] || selectedAc.images[0]}
                  alt={selectedAc.model}
                  className="modal-main-img"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_AC_SVG;
                  }}
                />
                {selectedAc.images.length > 1 && (
                  <div className="modal-thumbs">
                    {selectedAc.images.map((imgSrc, idx) => (
                      <img
                        key={idx}
                        src={imgSrc}
                        alt={`Prikaz ${idx + 1}`}
                        className={
                          idx === activeImageIdx ? "thumb active" : "thumb"
                        }
                        onClick={() => setActiveImageIdx(idx)}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_AC_SVG;
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div>
                <span className="ac-brand">{selectedAc.brand}</span>
                <h2>{selectedAc.model}</h2>
                <div className="modal-price">{selectedAc.price}</div>
                <p className="modal-desc">{selectedAc.description}</p>

                <div className="warranty-box">
                  <ShieldCheck size={20} />
                  <div>
                    <strong>Garancija i ovlašćena montaža</strong>
                    <p>{selectedAc.warranty}</p>
                  </div>
                </div>

                <ul className="modal-specs-list">
                  {selectedAc.specs.map((sp, i) => (
                    <li key={i}>
                      <CheckCircle2 size={15} />
                      <span>
                        {sp.label}: <strong>{sp.value}</strong>
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="btn-hero-primary"
                    onClick={() => scrollToInquiryWithModel(selectedAc.model)}
                  >
                    Pošalji upit na email
                  </button>
                  <button
                    type="button"
                    className="btn-whatsapp"
                    onClick={() =>
                      openWhatsapp(
                        `Zdravo Sjenica Frigo, zanima me ${selectedAc.model} (${selectedAc.price}).`
                      )
                    }
                  >
                    <MessageCircle size={15} /> Pitaj na WhatsApp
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