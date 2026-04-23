import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./i18n";
import "./App.css";

const LANGUAGES = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "hi", label: "हिन्दी", flag: "🇮🇳" },
  { code: "ja", label: "日本語", flag: "🇯🇵" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
  { code: "zh", label: "中文", flag: "🇨🇳" },
];

const RTL_LANGS = ["ar"];

function Navbar({ onLangOpen }) {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const currentLang = LANGUAGES.find((l) => l.code === i18n.language) || LANGUAGES[0];

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <div className="nav-brand">
          <span className="brand-dot" />
          Polyglot
        </div>

        <div className="nav-links">
          <a href="#home">{t("nav_home")}</a>
          <a href="#features">{t("nav_about")}</a>
          <a href="#contact">{t("nav_contact")}</a>
        </div>

        <button className="lang-toggle" onClick={onLangOpen}>
          <span>{currentLang.flag}</span>
          <span className="lang-toggle-label">{currentLang.label}</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </nav>
  );
}

function LangDrawer({ open, onClose }) {
  const { i18n } = useTranslation();

  const select = (code) => {
    i18n.changeLanguage(code);
    document.documentElement.dir = RTL_LANGS.includes(code) ? "rtl" : "ltr";
    document.documentElement.lang = code;
    onClose();
  };

  return (
    <>
      <div className={`drawer-overlay ${open ? "open" : ""}`} onClick={onClose} />
      <div className={`lang-drawer ${open ? "open" : ""}`}>
        <div className="drawer-header">
          <span className="drawer-title">Select Language</span>
          <button className="drawer-close" onClick={onClose}>✕</button>
        </div>
        <div className="lang-list">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              className={`lang-item ${i18n.language === l.code ? "active" : ""}`}
              onClick={() => select(l.code)}
            >
              <span className="lang-flag">{l.flag}</span>
              <span className="lang-name">{l.label}</span>
              {i18n.language === l.code && (
                <svg className="lang-check" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8l4 4 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

function Hero() {
  const { t } = useTranslation();
  return (
    <section id="home" className="hero">
      <div className="hero-bg" />
      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="eyebrow-dot" />
          {t("tagline")}
        </div>
        <h1 className="hero-title">{t("hero_title")}</h1>
        <p className="hero-sub">{t("hero_subtitle")}</p>
        <div className="hero-actions">
          <button className="btn-primary">{t("hero_cta")}</button>
          <button className="btn-ghost">{t("hero_secondary")}</button>
        </div>
      </div>
      <div className="hero-greeting">
        <div className="greeting-card">
          <p className="greeting-label">greeting</p>
          <p className="greeting-text">{t("greeting")}</p>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const { t } = useTranslation();
  const data = [
    { value: "2.4M+", key: "stats_users" },
    { value: "8", key: "stats_languages" },
    { value: "190+", key: "stats_countries" },
    { value: "99.9%", key: "stats_uptime" },
  ];
  return (
    <div className="stats-bar">
      {data.map((s) => (
        <div key={s.key} className="stat-item">
          <span className="stat-value">{s.value}</span>
          <span className="stat-label">{t(s.key)}</span>
        </div>
      ))}
    </div>
  );
}

function Features() {
  const { t } = useTranslation();
  const features = [
    { icon: "🌐", titleKey: "feature1_title", descKey: "feature1_desc" },
    { icon: "⚡", titleKey: "feature2_title", descKey: "feature2_desc" },
    { icon: "♿", titleKey: "feature3_title", descKey: "feature3_desc" },
  ];
  return (
    <section id="features" className="section">
      <div className="section-inner">
        <h2 className="section-title">{t("features_title")}</h2>
        <div className="features-grid">
          {features.map((f) => (
            <div key={f.titleKey} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{t(f.titleKey)}</h3>
              <p className="feature-desc">{t(f.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { t } = useTranslation();
  return (
    <section className="section section-alt">
      <div className="section-inner">
        <h2 className="section-title">{t("testimonial_title")}</h2>
        <div className="testimonials-grid">
          {[1, 2].map((n) => (
            <div key={n} className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"{t(`testimonial${n}`)}"</p>
              <p className="testimonial-author">— {t(`testimonial${n}_author`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { t } = useTranslation();
  return (
    <section id="contact" className="section">
      <div className="section-inner section-narrow">
        <h2 className="section-title">{t("contact_title")}</h2>
        <div className="contact-form">
          <div className="form-row">
            <input className="form-input" type="text" placeholder={t("contact_name")} />
            <input className="form-input" type="email" placeholder={t("contact_email")} />
          </div>
          <textarea className="form-textarea" rows={4} placeholder={t("contact_message")} />
          <button className="btn-primary">{t("contact_send")}</button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-dot" />
          Polyglot
        </div>
        <p className="footer-copy">{t("footer_copy")}</p>
      </div>
    </footer>
  );
}

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="app-root">
      <Navbar onLangOpen={() => setDrawerOpen(true)} />
      <LangDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <main>
        <Hero />
        <Stats />
        <Features />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}