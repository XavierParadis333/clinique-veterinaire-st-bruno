import { useEffect, useRef } from 'react';
import { Phone, MapPin, Clock, ArrowRight, ChevronRight, Stethoscope, Scissors, Heart, Shield, Award, Check, Star } from 'lucide-react';

export default function App() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      el.style.left = e.clientX + 'px';
      el.style.top = e.clientY + 'px';
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        style={{
          position: 'fixed',
          pointerEvents: 'none',
          zIndex: 9999,
          width: 220,
          height: 220,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,169,98,0.18) 0%, transparent 70%)',
          transform: 'translate(-50%,-50%)',
          filter: 'blur(24px)',
          transition: 'left 0.08s linear, top 0.08s linear',
        }}
      />

      <div className="site-wrapper">

        {/* ── NAVBAR ── */}
        <nav className="navbar">
          <div className="nav-inner">
            <a href="#" className="nav-logo">
              <span className="logo-main">Clinique Vétérinaire</span>
              <span className="logo-accent"> St-Bruno</span>
            </a>
            <ul className="nav-links">
              <li><a href="#services" className="nav-link">Services</a></li>
              <li><a href="#about" className="nav-link">À propos</a></li>
              <li><a href="#contact" className="nav-link">Contact</a></li>
            </ul>
            <a href="tel:4504416334" className="btn-nav-cta">
              <Phone size={13} />
              450-441-6334
            </a>
            <button className="nav-hamburger" aria-label="Menu">
              <span /><span /><span />
            </button>
          </div>
        </nav>

        {/* ── HERO ── */}
        <section className="hero">
          <div className="hero-bg">
            <img
              src="/images/hero.webp"
              alt="Clinique Vétérinaire St-Bruno"
              className="hero-img"
              fetchPriority="high"
              loading="eager"
            />
            <div className="hero-overlay" />
          </div>
          <div className="hero-content" style={{ width: '100%' }}>
            <div className="hero-badge">
              <Star size={11} />
              Saint-Bruno-de-Montarville · Sur rendez-vous
            </div>
            <h1 className="hero-title">
              Pour un soin<br />
              <span className="hero-title-accent">chaleureux</span><br />
              &amp; de qualité
            </h1>
            <p className="hero-sub">
              Dr. Sylvain Gratton M.V.B.Sc. et son équipe prennent soin de vos compagnons avec expertise et bienveillance — parce qu'ils méritent ce qu'il y a de mieux.
            </p>
            <div className="hero-phone">
              <Phone size={22} />
              450-441-6334
            </div>
            <div className="hero-actions">
              <a href="tel:4504416334" className="btn-primary">
                Prendre rendez-vous
                <ArrowRight size={15} style={{ marginLeft: '0.5rem' }} />
              </a>
              <a href="#services" className="btn-ghost">
                Nos services <ChevronRight size={15} />
              </a>
            </div>
          </div>
          <div className="hero-scroll-indicator">
            <div className="scroll-line" />
          </div>
        </section>

        {/* ── STATS BAND ── */}
        <div className="stats-band">
          <div className="stats-inner">
            <div className="stat-item">
              <span className="stat-number">20<span className="stat-plus">+</span></span>
              <span className="stat-label">Années d'expérience</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-number">5 000<span className="stat-plus">+</span></span>
              <span className="stat-label">Patients soignés</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-number">4</span>
              <span className="stat-label">Jours par semaine</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-number">1</span>
              <span className="stat-label">Vétérinaire dévoué</span>
            </div>
          </div>
        </div>

        {/* ── SERVICES ── */}
        <section className="services-section" id="services">
          <div className="section-inner">
            <div className="section-header">
              <span className="section-eyebrow">Nos soins</span>
              <h2 className="section-title">
                Des soins attentionnés<br />
                pour vos <span className="title-accent">compagnons</span>
              </h2>
            </div>
            <div className="services-grid">

              {/* Card 1 */}
              <div className="service-card">
                <div className="service-img-wrap">
                  <img src="/images/service1.webp" alt="Médecine générale" className="service-img" loading="lazy" />
                  <div className="service-img-overlay" />
                </div>
                <div className="service-body">
                  <div className="service-icon-wrap">
                    <Stethoscope size={18} />
                  </div>
                  <h3 className="service-title">Médecine Générale</h3>
                  <p className="service-desc">
                    Examens de routine, vaccinations et bilans de santé complets pour assurer le bien-être de vos animaux tout au long de leur vie.
                  </p>
                  <ul className="service-list">
                    <li><Check size={13} /> Examens annuels</li>
                    <li><Check size={13} /> Vaccinations</li>
                    <li><Check size={13} /> Analyses sanguines</li>
                  </ul>
                  <a href="tel:4504416334" className="service-link">
                    Prendre rendez-vous <ArrowRight size={13} />
                  </a>
                </div>
              </div>

              {/* Card 2 – featured */}
              <div className="service-card service-card--featured">
                <div className="service-img-wrap">
                  <img src="/images/service2.webp" alt="Chirurgie vétérinaire" className="service-img" loading="lazy" />
                  <div className="service-img-overlay" />
                </div>
                <div className="service-body">
                  <div className="service-icon-wrap service-icon-wrap--accent">
                    <Scissors size={18} />
                  </div>
                  <h3 className="service-title">Chirurgie Vétérinaire</h3>
                  <p className="service-desc">
                    Stérilisation, interventions orthopédiques et chirurgies spécialisées réalisées dans un environnement stérile et sécurisé.
                  </p>
                  <ul className="service-list">
                    <li><Check size={13} /> Stérilisation</li>
                    <li><Check size={13} /> Chirurgie douce</li>
                    <li><Check size={13} /> Suivi post-opératoire</li>
                  </ul>
                  <a href="tel:4504416334" className="service-link service-link--accent">
                    Prendre rendez-vous <ArrowRight size={13} />
                  </a>
                </div>
              </div>

              {/* Card 3 */}
              <div className="service-card">
                <div className="service-img-wrap">
                  <img src="/images/service3.webp" alt="Soins et prévention" className="service-img" loading="lazy" />
                  <div className="service-img-overlay" />
                </div>
                <div className="service-body">
                  <div className="service-icon-wrap">
                    <Heart size={18} />
                  </div>
                  <h3 className="service-title">Soins &amp; Prévention</h3>
                  <p className="service-desc">
                    Dentisterie, déparasitage et conseils nutritionnels personnalisés pour garder votre animal en pleine forme toute l'année.
                  </p>
                  <ul className="service-list">
                    <li><Check size={13} /> Soins dentaires</li>
                    <li><Check size={13} /> Déparasitage</li>
                    <li><Check size={13} /> Nutrition &amp; conseils</li>
                  </ul>
                  <a href="tel:4504416334" className="service-link">
                    Prendre rendez-vous <ArrowRight size={13} />
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── ABOUT / WHY ── */}
        <section className="why-section" id="about">
          <div className="why-inner">
            <div className="why-visual">
              <img src="/images/about.webp" alt="Dr. Sylvain Gratton en consultation" className="why-img" loading="lazy" />
              <div className="why-badge-float">
                <div>
                  <div className="why-badge-num">20+</div>
                  <div className="why-badge-text">Ans d'expertise<br />vétérinaire</div>
                </div>
              </div>
            </div>
            <div className="why-content">
              <span className="section-eyebrow">Notre approche</span>
              <h2 className="section-title why-title">
                Une médecine vétérinaire<br />
                <span className="title-accent">humaine</span> &amp; engagée
              </h2>
              <p className="why-desc">
                Fondée par Dr. Sylvain Gratton M.V.B.Sc., la Clinique Vétérinaire St-Bruno offre des soins de qualité dans une atmosphère chaleureuse. Nous croyons que chaque animal mérite attention, respect et les meilleurs soins possibles.
              </p>
              <div className="why-pillars">
                <div className="pillar">
                  <div className="pillar-icon"><Shield size={16} /></div>
                  <div>
                    <div className="pillar-title">Expertise certifiée</div>
                    <div className="pillar-desc">Membre de l'Ordre des médecins vétérinaires du Québec avec plus de 20 ans de pratique clinique.</div>
                  </div>
                </div>
                <div className="pillar">
                  <div className="pillar-icon"><Heart size={16} /></div>
                  <div>
                    <div className="pillar-title">Approche bienveillante</div>
                    <div className="pillar-desc">Chaque consultation est personnalisée — nous prenons le temps d'écouter et d'expliquer chaque étape du traitement.</div>
                  </div>
                </div>
                <div className="pillar">
                  <div className="pillar-icon"><Award size={16} /></div>
                  <div>
                    <div className="pillar-title">Équipement de pointe</div>
                    <div className="pillar-desc">Radiographie numérique, analyses en clinique et bloc opératoire stérile pour des résultats optimaux.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="cta-section">
          <div className="cta-bg">
            <img src="/images/cta.webp" alt="Votre animal mérite le meilleur" className="cta-img" loading="lazy" />
            <div className="cta-overlay" />
          </div>
          <div className="cta-content">
            <div className="cta-offer-badge">
              <Phone size={13} />
              <span>Lun — Jeu · 10h00 à 19h00 · <strong>Sur rendez-vous</strong></span>
            </div>
            <h2 className="cta-title">
              Votre compagnon<br />mérite les <span className="cta-title-accent">meilleurs soins</span>
            </h2>
            <p className="cta-sub">
              Appelez-nous dès aujourd'hui pour prendre rendez-vous. Notre équipe est là pour répondre à vos questions et prendre soin de votre animal avec le plus grand dévouement.
            </p>
            <div className="cta-actions">
              <a href="tel:4504416334" className="btn-cta-main">
                <Phone size={15} />
                Appeler maintenant
              </a>
              <a href="mailto:cliniqueveterinairestbruno@gmail.com" className="btn-cta-phone">
                Nous écrire
              </a>
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="footer" id="contact">
          <div className="footer-inner">
            <div>
              <div className="footer-logo">
                <span className="logo-main">Clinique Vétérinaire</span>
                <span className="logo-accent"> St-Bruno</span>
              </div>
              <p className="footer-tagline">
                « Pour un service chaleureux et de qualité ! »<br />
                — Dr. Sylvain Gratton M.V.B.Sc.
              </p>
              <div className="footer-contact">
                <a href="tel:4504416334" className="footer-phone">
                  <Phone size={15} />
                  450-441-6334
                </a>
                <span className="footer-hours">
                  <Clock size={13} />
                  Lun — Jeu : 10h00 – 19h00
                </span>
                <span className="footer-location">
                  <MapPin size={13} />
                  27 Chem. de la Rabastalière E, Saint-Bruno-de-Montarville
                </span>
              </div>
            </div>
            <div>
              <h4 className="footer-heading">Services</h4>
              <ul className="footer-links">
                <li><a href="#services">Médecine générale</a></li>
                <li><a href="#services">Chirurgie vétérinaire</a></li>
                <li><a href="#services">Soins &amp; Prévention</a></li>
                <li><a href="#services">Dentisterie animale</a></li>
              </ul>
            </div>
            <div>
              <h4 className="footer-heading">Clinique</h4>
              <ul className="footer-links">
                <li><a href="#about">À propos</a></li>
                <li><a href="#about">Notre équipe</a></li>
                <li><a href="#contact">Nous joindre</a></li>
                <li><a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a></li>
              </ul>
            </div>
            <div>
              <h4 className="footer-heading">Heures</h4>
              <ul className="footer-links">
                <li><a href="#">Lundi : 10h – 19h</a></li>
                <li><a href="#">Mardi : 10h – 19h</a></li>
                <li><a href="#">Mercredi : 10h – 19h</a></li>
                <li><a href="#">Jeudi : 10h – 19h</a></li>
                <li><a href="#" style={{ color: 'rgba(244,243,240,0.25)', cursor: 'default' }}>Ven – Dim : Fermé</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2024 Clinique Vétérinaire St-Bruno Inc. Tous droits réservés.</span>
            <div className="footer-legal">
              <a href="#">Politique de confidentialité</a>
              <a href="#">Conditions d'utilisation</a>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}
