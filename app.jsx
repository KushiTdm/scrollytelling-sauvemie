const FM = window.Motion || window.FramerMotion;
const { useRef, useState, useEffect } = React;

// Simple viewport hook
function useIsMobile() {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  useEffect(() => {
    const onR = () => setM(window.innerWidth < 768);
    window.addEventListener('resize', onR);
    return () => window.removeEventListener('resize', onR);
  }, []);
  return m;
}

const C = {
  cream: '#FBF7F0',
  creamDeep: '#F2EADB',
  espresso: '#1A140E',
  espressoSoft: '#2A2017',
  gold: '#B8893D',
  goldLight: '#D4A85C',
  goldDim: '#8A6A3A',
  green: '#3D8B63',
  greenLight: '#5FA87D',
  mute: '#6B5D4A',
};

// ————— HERO —————
function Hero() {
  const isMobile = useIsMobile();
  return (
    <section style={{
      minHeight: '100vh', padding: isMobile ? '32px 20px 24px' : '80px 48px 40px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      position: 'relative',
    }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: C.cream, fontFamily: '"Instrument Serif", serif', fontSize: 20, lineHeight: 1
          }}>S</div>
          <span style={{ fontFamily: '"Instrument Serif", serif', fontSize: 22, color: C.espresso }}>SauveMie</span>
        </div>
        {isMobile ? (
          <a style={{
            background: C.espresso, color: C.cream, padding: '8px 16px', borderRadius: 999,
            fontSize: 12, fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap',
          }}>Essai gratuit</a>
        ) : (
          <div style={{ display: 'flex', gap: 28, fontSize: 14, color: C.espresso, alignItems: 'center' }}>
            <a style={{ opacity: 0.7, cursor: 'pointer' }}>Produit</a>
            <a style={{ opacity: 0.7, cursor: 'pointer' }}>Tarifs</a>
            <a style={{ opacity: 0.7, cursor: 'pointer' }}>Témoignages</a>
            <a style={{
              background: C.espresso, color: C.cream, padding: '10px 20px', borderRadius: 999,
              fontSize: 13, fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap',
            }}>Essai gratuit</a>
          </div>
        )}
      </nav>

      <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '6px 14px', borderRadius: 999,
          background: `${C.green}18`, border: `1px solid ${C.green}44`,
          fontSize: isMobile ? 11 : 12, color: C.green, fontWeight: 500, marginBottom: isMobile ? 20 : 28,
          textAlign: 'center',
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.green, flexShrink: 0 }} />
          <span>Déployé dans 1 247 boulangeries</span>
        </div>
        <h1 style={{
          fontFamily: '"Instrument Serif", serif',
          fontSize: isMobile ? 'clamp(44px, 13vw, 72px)' : 'clamp(56px, 8vw, 116px)',
          lineHeight: 0.95,
          color: C.espresso, margin: 0, letterSpacing: -1.5, fontWeight: 400,
        }}>
          Vos invendus,<br />
          <span style={{ fontStyle: 'italic', color: C.gold }}>en un geste.</span>
        </h1>
        <p style={{
          fontSize: isMobile ? 15 : 18, color: C.mute,
          maxWidth: 560, margin: isMobile ? '20px auto 0' : '28px auto 0', lineHeight: 1.55,
          padding: isMobile ? '0 4px' : 0,
        }}>
          SauveMie transforme vos fins de journée en chiffre d'affaires. Un tap, et vos produits partent aux clients du quartier.
        </p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: isMobile ? 28 : 36, flexWrap: 'wrap' }}>
          <button style={{
            background: C.espresso, color: C.cream, border: 'none',
            padding: isMobile ? '12px 22px' : '14px 28px', borderRadius: 999,
            fontSize: isMobile ? 13 : 14, fontWeight: 500,
            cursor: 'pointer', whiteSpace: 'nowrap',
          }}>Tester gratuitement →</button>
          <button style={{
            background: 'transparent', color: C.espresso, border: `1px solid ${C.espresso}33`,
            padding: isMobile ? '12px 22px' : '14px 28px', borderRadius: 999,
            fontSize: isMobile ? 13 : 14, fontWeight: 500,
            cursor: 'pointer', whiteSpace: 'nowrap',
          }}>Voir une démo</button>
        </div>
      </div>
      <div style={{ textAlign: 'center', opacity: 0.4, fontSize: 11, letterSpacing: 2 }}>
        SCROLLEZ POUR DÉCOUVRIR ↓
      </div>
    </section>
  );
}

// ————— PhaseText helper (side-copy with parallax; stacks on mobile) —————
function PhaseText({ progress, start, end, align, isMobile, children }) {
  const opacity = FM.useTransform(progress, [start - 0.04, start, end, end + 0.04], [0, 1, 1, 0]);
  const y = FM.useTransform(progress, [start - 0.04, start, end, end + 0.04], [50, 0, 0, -50]);
  if (isMobile) {
    return (
      <FM.motion.div style={{
        opacity, y,
        position: 'absolute', top: 0, left: 0, right: 0,
        paddingTop: '7vh', paddingLeft: 20, paddingRight: 20,
        pointerEvents: 'none',
      }}>
        <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center' }}>{children}</div>
      </FM.motion.div>
    );
  }
  return (
    <FM.motion.div
      style={{
        opacity, y,
        position: 'absolute', top: 0, bottom: 0,
        left: align === 'right' ? '50%' : 0,
        right: align === 'left' ? '50%' : 0,
        display: 'flex', alignItems: 'center',
        padding: align === 'right' ? '0 6vw 0 2vw' : '0 2vw 0 6vw',
        pointerEvents: 'none',
      }}
    >
      <div style={{ maxWidth: 440 }}>{children}</div>
    </FM.motion.div>
  );
}

// ————— SCROLLY — 4 phases, slow and gentle —————
// Phase 1 (0.00 – 0.28): CENTRE · phone starts tiny so the headline reads, then grows to full size (Production du matin screen)
// Phase 2 (0.28 – 0.52): GAUCHE / texte droite · Sélection panier flash
// Phase 3 (0.52 – 0.76): DROITE / texte gauche · Rapport IA (Levain)
// Phase 4 (0.76 – 1.00): CENTRE · stats finales autour

function Scrolly() {
  const ref = useRef(null);
  const isMobile = useIsMobile();
  const { scrollYProgress } = FM.useScroll({ target: ref, offset: ['start start', 'end end'] });

  // Gentle X: centre → -22vw → +22vw → centre on desktop; always centre on mobile.
  const phoneX = FM.useTransform(scrollYProgress,
    [0,    0.28, 0.36,  0.52, 0.60, 0.76, 0.84, 1],
    isMobile
      ? ['0vw','0vw','0vw','0vw','0vw','0vw','0vw','0vw']
      : ['0vw','0vw','-22vw','-22vw','22vw','22vw','0vw','0vw']
  );
  // Slight Y adjustment — mobile pushes phone lower to give text room above
  const phoneY = FM.useTransform(scrollYProgress,
    [0, 0.04, 0.28, 1],
    isMobile ? ['0vh', '0vh', '14vh', '14vh'] : ['0vh', '0vh', '0vh', '0vh']
  );
  // Scale: tiny at start so hero text reads behind it,
  // then grows. Mobile caps smaller so it leaves room for the text column above.
  const scale = FM.useTransform(scrollYProgress,
    [0,     0.04, 0.16, 0.76, 0.84, 1],
    isMobile
      ? [0.32, 0.36, 0.68, 0.68, 0.60, 0.60]
      : [0.28, 0.32, 1.0,  1.0,  0.92, 0.92]
  );

  // Screen cross-fades — longer durations for smoother reads
  const dashOp    = FM.useTransform(scrollYProgress, [0, 0.28, 0.34], [1, 1, 0]);
  const selectOp  = FM.useTransform(scrollYProgress, [0.28, 0.38, 0.48, 0.54], [0, 1, 1, 0]);
  const rapportOp = FM.useTransform(scrollYProgress, [0.52, 0.62, 0.72, 0.78], [0, 1, 1, 0]);
  const analyseOp = FM.useTransform(scrollYProgress, [0.76, 0.84, 1, 1], [0, 1, 1, 1]);

  // Select-screen inner progress (checkboxes reveal over phase 2)
  const [selectProg, setSelectProg] = useState(0);
  FM.useMotionValueEvent(scrollYProgress, 'change', v => {
    setSelectProg(Math.max(0, Math.min(1, (v - 0.30) / (0.50 - 0.30))));
  });

  // Phase 4 stats dashboard fade in
  const statsOp = FM.useTransform(scrollYProgress, [0.76, 0.88], [0, 1]);
  const statsY  = FM.useTransform(scrollYProgress, [0.76, 0.92], [60, 0]);

  // Background "80%" during phase 1
  const bgNumOp = FM.useTransform(scrollYProgress, [0, 0.04, 0.22, 0.28], [0, 1, 1, 0]);

  return (
    <section ref={ref} style={{ position: 'relative', height: '650vh', background: C.cream }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>
        {/* Ambient bg */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(ellipse at 50% 50%, ${C.goldLight}22, transparent 60%), ${C.cream}`,
        }} />

        {/* Big background "80%" for phase 1 */}
        <FM.motion.div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: bgNumOp, pointerEvents: 'none',
        }}>
          <div style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: 'clamp(200px, 32vw, 480px)',
            color: C.gold, opacity: 0.1, lineHeight: 0.8, letterSpacing: -6, fontStyle: 'italic',
          }}>80%</div>
        </FM.motion.div>

        {/* Phase 1 — center headline (visible during phase 1 while phone is small) */}
        <FM.motion.div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: FM.useTransform(scrollYProgress, [0, 0.04, 0.20, 0.28], [0, 1, 1, 0]),
          pointerEvents: 'none',
          padding: isMobile ? '0 20px' : 0,
        }}>
          <div style={{ textAlign: 'center', paddingBottom: isMobile ? '28vh' : '38vh' }}>
            <div style={{ fontSize: isMobile ? 11 : 12, letterSpacing: 2, color: C.gold, fontWeight: 600, marginBottom: isMobile ? 12 : 16 }}>① L'INTERFACE</div>
            <h2 style={{
              fontFamily: '"Instrument Serif", serif',
              fontSize: isMobile ? 36 : 64,
              lineHeight: 1,
              color: C.espresso, margin: 0, fontWeight: 400, letterSpacing: -1,
            }}>
              <span style={{ color: C.green, fontStyle: 'italic' }}>80 %</span> de réduction<br/>
              des invendus <span style={{ color: C.mute }}>en deux clics.</span>
            </h2>
            <p style={{ fontSize: isMobile ? 14 : 16, color: C.mute, maxWidth: 540, margin: isMobile ? '14px auto 0' : '22px auto 0', lineHeight: 1.55 }}>
              Une interface sombre et épurée, pensée pour les mains farineuses d'un boulanger pressé.
            </p>
          </div>
        </FM.motion.div>

        {/* Phase 2 — LEFT phone / RIGHT text · Sélection */}
        <PhaseText progress={scrollYProgress} start={0.34} end={0.50} align="right" isMobile={isMobile}>
          <div>
            <div style={{ fontSize: isMobile ? 11 : 12, letterSpacing: 2, color: C.gold, fontWeight: 600, marginBottom: isMobile ? 10 : 16 }}>② SÉLECTION · PANIER FLASH</div>
            <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: isMobile ? 32 : 56, lineHeight: 0.98, color: C.espresso, margin: 0, fontWeight: 400, letterSpacing: -0.8 }}>
              Croissants, traditions,<br/>
              <span style={{ fontStyle: 'italic', color: C.gold }}>ce qu'il reste</span><br/>
              part en un geste.
            </h2>
            <p style={{ fontSize: isMobile ? 13 : 15, color: C.mute, lineHeight: 1.55, marginTop: isMobile ? 12 : 22 }}>
              {isMobile
                ? "L'algo pré-coche, vous ajustez d'un pouce. 15 secondes — vos clients du quartier sont notifiés."
                : "L'algorithme pré-coche les invendus probables. Vous ajustez d'un pouce. 15 secondes, montre en main, et vos clients du quartier reçoivent la notification avant fermeture."}
            </p>
          </div>
        </PhaseText>

        {/* Phase 3 — RIGHT phone / LEFT text · Rapport IA */}
        <PhaseText progress={scrollYProgress} start={0.58} end={0.74} align="left" isMobile={isMobile}>
          <div>
            <div style={{ fontSize: isMobile ? 11 : 12, letterSpacing: 2, color: C.gold, fontWeight: 600, marginBottom: isMobile ? 10 : 16 }}>③ INTELLIGENCE · LEVAIN</div>
            <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: isMobile ? 32 : 56, lineHeight: 0.98, color: C.espresso, margin: 0, fontWeight: 400, letterSpacing: -0.8 }}>
              Une IA qui connaît<br/>
              <span style={{ fontStyle: 'italic', color: C.gold }}>vos fournées</span><br/>
              mieux que vous.
            </h2>
            <p style={{ fontSize: isMobile ? 13 : 15, color: C.mute, lineHeight: 1.55, marginTop: isMobile ? 12 : 22 }}>
              {isMobile
                ? "Historique, météo, commandes. Un rapport de 30 s chaque soir."
                : "Levain analyse historique, météo et commandes pour prévoir la production du lendemain. Chaque soir, un rapport de 30 secondes."}
            </p>
          </div>
        </PhaseText>

        {/* Phase 6 — STATS around centered phone */}
        <FM.motion.div style={{
          position: 'absolute', inset: 0,
          opacity: statsOp, y: statsY,
          display: 'flex', alignItems: isMobile ? 'flex-start' : 'center', justifyContent: 'center',
          padding: isMobile ? '7vh 16px 0' : '40px', pointerEvents: 'none',
        }}>
          <StatsDashboard isMobile={isMobile} />
        </FM.motion.div>

        {/* THE PHONE */}
        <div style={{
          position: 'absolute', inset: 0, display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          perspective: 1200, pointerEvents: 'none',
        }}>
          <FM.motion.div style={{
            x: phoneX, y: phoneY, scale,
          }}>
            <PhoneFrame>
              <FM.motion.div style={{ position: 'absolute', inset: 0, opacity: dashOp }}><ScreenDashboard /></FM.motion.div>
              <FM.motion.div style={{ position: 'absolute', inset: 0, opacity: selectOp }}><ScreenSelect progress={selectProg} /></FM.motion.div>
              <FM.motion.div style={{ position: 'absolute', inset: 0, opacity: rapportOp }}><ScreenRapport /></FM.motion.div>
              <FM.motion.div style={{ position: 'absolute', inset: 0, opacity: analyseOp }}><ScreenAnalyse /></FM.motion.div>
            </PhoneFrame>
          </FM.motion.div>
        </div>

        <PhaseIndicator progress={scrollYProgress} isMobile={isMobile} />
      </div>
    </section>
  );
}

// ————— Phase indicator —————
function PhaseIndicator({ progress }) {
  const phases = [
    { label: 'Interface', start: 0,    end: 0.28 },
    { label: 'Sélection', start: 0.28, end: 0.52 },
    { label: 'Levain IA', start: 0.52, end: 0.76 },
    { label: 'Résultats', start: 0.76, end: 1 },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)',
      display: 'flex', gap: 14, alignItems: 'center',
      background: `${C.cream}cc`, backdropFilter: 'blur(8px)',
      padding: '10px 18px', borderRadius: 999,
      border: `1px solid ${C.espresso}14`,
    }}>
      {phases.map((p, i) => [
        <div key={p.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FM.motion.div style={{
            width: 8, height: 8, borderRadius: '50%',
            background: FM.useTransform(progress, v => v >= p.start ? C.gold : C.mute + '55'),
            scale: FM.useTransform(progress, v => (v >= p.start && v < p.end) ? 1.4 : 1),
          }} />
          <span style={{ fontSize: 11, color: C.espresso, opacity: 0.75 }}>{String(i + 1).padStart(2,'0')} · {p.label}</span>
        </div>,
        i < phases.length - 1 ? <span key={p.label + '-sep'} style={{ width: 12, height: 1, background: C.mute + '44' }} /> : null
      ])}
    </div>
  );
}

// ————— Stats dashboard (final frame, centered phone) —————
function StatsDashboard() {
  return (
    <div style={{
      width: '100%', maxWidth: 1360, margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1fr 380px 1fr',
      gap: 20,
      alignItems: 'stretch',
      height: 'min(85vh, 680px)',
    }}>
      {/* LEFT — invendu rate chart (percentage only) */}
      <div style={{
        background: C.creamDeep, borderRadius: 24, padding: '22px 24px',
        display: 'flex', flexDirection: 'column',
        border: `1px solid ${C.goldDim}22`, minHeight: 0,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 10, letterSpacing: 1.5, color: C.gold, fontWeight: 600 }}>TAUX D'INVENDU</div>
            <div style={{ fontSize: 11, color: C.mute, marginTop: 4 }}>avant / après SauveMie</div>
          </div>
          <div style={{
            padding: '4px 10px', borderRadius: 999,
            background: `${C.green}18`, color: C.green, fontSize: 11, fontWeight: 600,
            whiteSpace: 'nowrap',
          }}>↘ −76 %</div>
        </div>

        {/* Two big % figures */}
        <div style={{ display: 'flex', gap: 24, marginTop: 18, alignItems: 'baseline' }}>
          <div>
            <div style={{ fontSize: 9, letterSpacing: 1, color: C.mute, fontWeight: 600 }}>AVANT</div>
            <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 44, color: C.mute, lineHeight: 1, marginTop: 4, fontStyle: 'italic' }}>
              18<span style={{ fontSize: 22 }}>%</span>
            </div>
          </div>
          <div style={{ color: C.goldDim, fontSize: 22 }}>→</div>
          <div>
            <div style={{ fontSize: 9, letterSpacing: 1, color: C.green, fontWeight: 600 }}>AUJOURD'HUI</div>
            <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 52, color: C.green, lineHeight: 1, marginTop: 4, fontStyle: 'italic' }}>
              4,3<span style={{ fontSize: 26 }}>%</span>
            </div>
          </div>
        </div>

        {/* Chart area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', marginTop: 18, minHeight: 0 }}>
          <div style={{ fontSize: 10, letterSpacing: 1, color: C.mute, fontWeight: 600, marginBottom: 8 }}>ÉVOLUTION · 14 JOURS</div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 3, position: 'relative', minHeight: 80 }}>
            {/* baseline 10% line */}
            <div style={{
              position: 'absolute', left: 0, right: 0, bottom: '55%',
              borderTop: `1px dashed ${C.goldDim}44`,
              fontSize: 9, color: C.mute,
            }}>
              <span style={{ position: 'absolute', right: 0, top: -6, background: C.creamDeep, padding: '0 4px' }}>objectif 10 %</span>
            </div>
            {[16, 14, 18, 12, 15, 11, 9, 8, 10, 6, 7, 5, 4, 4.3].map((v, i) => {
              const h = (v / 20) * 100;
              const good = v <= 10;
              return (
                <div key={i} style={{
                  flex: 1, height: `${h}%`, minHeight: 4,
                  background: good ? `linear-gradient(180deg, ${C.greenLight}, ${C.green})` : `${C.goldDim}66`,
                  borderRadius: '3px 3px 1px 1px',
                }} />
              );
            })}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: C.mute, marginTop: 6 }}>
            <span>1er avril</span><span>aujourd'hui</span>
          </div>
        </div>
      </div>

      {/* CENTER — phone slot (transparent, no dashed border) */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute', top: -14, left: 0, right: 0,
          textAlign: 'center', fontSize: 10, color: C.gold, letterSpacing: 2, fontWeight: 600
        }}>
          ● LIVE SUR VOTRE MOBILE
        </div>
      </div>

      {/* RIGHT — KPIs stack */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 0 }}>
        <KpiCard label="Invendus sauvés" value="847" unit="produits ce mois-ci" accent={C.green} icon="🥐" />
        <KpiCard label="Nouveaux clients" value="+127" unit="fidélisés via SauveMie" accent={C.gold} icon="👥" />
        <KpiCard label="Temps passé" value="4'20" unit="par jour pour tout publier" accent={C.espresso} icon="⏱" />
      </div>
    </div>
  );
}

function KpiCard({ label, value, unit, accent, icon }) {
  return (
    <div style={{
      flex: 1, background: C.cream, border: `1px solid ${C.goldDim}22`,
      borderRadius: 18, padding: '16px 18px', display: 'flex', flexDirection: 'column',
      justifyContent: 'center', position: 'relative', overflow: 'hidden', minHeight: 0,
    }}>
      <div style={{
        position: 'absolute', top: 14, right: 14,
        width: 32, height: 32, borderRadius: 9,
        background: `${accent}18`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
      }}>{icon}</div>
      <div style={{ fontSize: 10, letterSpacing: 1.3, color: C.mute, fontWeight: 600 }}>{label.toUpperCase()}</div>
      <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 40, color: accent, lineHeight: 1, marginTop: 6, fontStyle: 'italic' }}>{value}</div>
      <div style={{ fontSize: 11, color: C.mute, marginTop: 4 }}>{unit}</div>
    </div>
  );
}

// ————— OUTRO —————
function Outro() {
  return (
    <section style={{
      minHeight: '70vh', background: C.espresso, color: C.cream,
      padding: '120px 48px',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', textAlign: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse at 50% 0%, ${C.gold}33, transparent 50%)`,
        pointerEvents: 'none',
      }} />
      <div style={{ fontSize: 12, letterSpacing: 3, color: C.goldLight, fontWeight: 600, marginBottom: 24 }}>
        REJOIGNEZ LES 1 247 BOULANGERIES
      </div>
      <h2 style={{
        fontFamily: '"Instrument Serif", serif',
        fontSize: 'clamp(48px, 7vw, 96px)', lineHeight: 0.95, margin: 0,
        fontWeight: 400, letterSpacing: -1.5, maxWidth: 900,
      }}>
        Ce soir, votre four<br/>
        sera <span style={{ fontStyle: 'italic', color: C.goldLight }}>vide</span>.<br/>
        <span style={{ color: C.goldLight, fontStyle: 'italic' }}>Pas votre caisse.</span>
      </h2>
      <div style={{ display: 'flex', gap: 12, marginTop: 48 }}>
        <button style={{
          background: C.goldLight, color: C.espresso, border: 'none',
          padding: '16px 32px', borderRadius: 999, fontSize: 15, fontWeight: 600, cursor: 'pointer',
        }}>Commencer gratuitement →</button>
        <button style={{
          background: 'transparent', color: C.cream, border: `1px solid ${C.cream}33`,
          padding: '16px 32px', borderRadius: 999, fontSize: 15, fontWeight: 500, cursor: 'pointer',
        }}>Parler à un conseiller</button>
      </div>
      <div style={{ fontSize: 12, color: C.cream, opacity: 0.4, marginTop: 24 }}>
        14 jours d'essai · sans carte bancaire · installation en 10 minutes
      </div>
    </section>
  );
}

function App() {
  return (
    <div style={{ background: C.cream, color: C.espresso, fontFamily: '"Geist", system-ui, sans-serif' }}>
      <Hero />
      <Scrolly />
      <Outro />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
