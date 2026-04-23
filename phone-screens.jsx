// Phone screens — inspired by a dark gold artisan bakery back-office aesthetic
// Three states: dashboard, selection, validation, notification

const SCREEN_BG = '#1A140E';
const GOLD = '#E8B959';
const GOLD_SOFT = '#C9923D';
const GOLD_DIM = '#8A6A3A';
const CREAM = '#F3E7D1';
const GREEN = '#4AA572';
const RED_SOFT = '#C56B5C';

function ScreenChrome({ children }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: SCREEN_BG,
        borderRadius: 38,
        overflow: 'hidden',
        color: CREAM,
        fontFamily: '"Geist", system-ui, sans-serif',
        fontSize: 11,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Status bar */}
      <div style={{ padding: '12px 22px 0', display: 'flex', justifyContent: 'space-between', fontSize: 11, color: CREAM, opacity: 0.85, fontWeight: 600 }}>
        <span>9:41</span>
        <span style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <span style={{ display: 'inline-block', width: 14, height: 8, border: `1px solid ${CREAM}`, borderRadius: 2, opacity: 0.7 }} />
        </span>
      </div>
      {/* Dynamic island */}
      <div style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)', width: 90, height: 26, background: '#000', borderRadius: 999 }} />

      {/* Header */}
      <div style={{ padding: '18px 18px 12px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px solid ${GOLD_DIM}22` }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: `linear-gradient(135deg, ${GOLD}, ${GOLD_SOFT})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={SCREEN_BG} strokeWidth="2.5" strokeLinecap="round">
            <path d="M4 14 C 6 8, 18 8, 20 14 L 18 16 L 6 16 Z" fill={SCREEN_BG} opacity="0.6" />
          </svg>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 15, letterSpacing: 0.2, lineHeight: 1 }}>SauveMie</div>
          <div style={{ fontSize: 8, letterSpacing: 1.5, color: GOLD, opacity: 0.8, marginTop: 2 }}>ESPACE BOULANGER</div>
        </div>
        <div style={{ width: 22, height: 22, borderRadius: 6, border: `1px solid ${GOLD_DIM}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: GOLD }}>?</div>
      </div>

      {children}

      {/* Bottom nav */}
      <div style={{ marginTop: 'auto', padding: '10px 14px 14px', display: 'flex', justifyContent: 'space-around', borderTop: `1px solid ${GOLD_DIM}22`, fontSize: 8, letterSpacing: 0.5 }}>
        {['Accueil', 'Journée', 'Commandes', 'Menu'].map((t, i) => (
          <div key={t} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, color: i === 1 ? GOLD : CREAM, opacity: i === 1 ? 1 : 0.45 }}>
            <div style={{ width: 14, height: 14, border: `1.5px solid currentColor`, borderRadius: 3 }} />
            <span>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ————— SCREEN A: Dashboard (Phase 1 – rotation) —————
function ScreenDashboard() {
  return (
    <ScreenChrome>
      <div style={{ padding: '14px 18px', flex: 1, overflow: 'hidden' }}>
        <div style={{ background: `${GOLD}14`, border: `1px solid ${GOLD_DIM}44`, borderRadius: 10, padding: '8px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 18, height: 18, borderRadius: 5, background: `${GOLD}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }}>☀</div>
            <span style={{ fontSize: 9, letterSpacing: 1.2, color: GOLD, fontWeight: 600 }}>PRODUCTION MATIN</span>
          </div>
          <span style={{ fontSize: 8, padding: '2px 8px', borderRadius: 999, background: `${GOLD}22`, color: GOLD }}>En cours</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 8, color: CREAM, opacity: 0.5, letterSpacing: 0.5 }}>Jeudi 23 Avril</div>
            <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 22, lineHeight: 1, marginTop: 4 }}>Production<br/>du matin</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 18, color: GOLD, fontWeight: 600 }}>412 €</div>
            <div style={{ fontSize: 8, color: CREAM, opacity: 0.5 }}>CA estimé</div>
          </div>
        </div>

        <div style={{ border: `1px solid ${GOLD_DIM}44`, borderRadius: 10, padding: 10, marginBottom: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div>
              <div style={{ fontSize: 11, color: GOLD, fontWeight: 600 }}>🥖 Pains & Boulangerie</div>
              <div style={{ fontSize: 8, color: CREAM, opacity: 0.5, marginTop: 2 }}>24 pièces · 84 € CA</div>
            </div>
            <span style={{ color: GOLD, opacity: 0.5 }}>⌃</span>
          </div>
          {['Pain de campagne', 'Baguette tradition', 'Pain aux céréales'].map((n, i) => (
            <div key={n} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0', borderTop: i ? `1px solid ${GOLD_DIM}22` : 'none' }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 600 }}>{n}</div>
                <div style={{ fontSize: 8, color: CREAM, opacity: 0.5 }}>3.50 €/pièce</div>
              </div>
              <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                <div style={{ width: 18, height: 18, borderRadius: 5, border: `1px solid ${GOLD_DIM}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: GOLD }}>−</div>
                <span style={{ fontSize: 12, fontWeight: 600, width: 18, textAlign: 'center' }}>{10 - i * 2}</span>
                <div style={{ width: 18, height: 18, borderRadius: 5, background: GOLD, color: SCREEN_BG, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>+</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: `linear-gradient(135deg, ${GOLD}22, ${GREEN}18)`, border: `1px solid ${GOLD_DIM}55`, borderRadius: 10, padding: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: `${GOLD}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>✦</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: CREAM }}>Prévisions IA du jour</div>
            <div style={{ fontSize: 8, color: CREAM, opacity: 0.6 }}>18 produits · historique + météo</div>
          </div>
          <span style={{ color: GOLD }}>›</span>
        </div>
      </div>
    </ScreenChrome>
  );
}

// ————— SCREEN B: Selection (Phase 2 - Étape A) —————
function ScreenSelect({ progress = 0 }) {
  // progress 0..1 — items check in as progress increases
  const items = [
    { name: 'Croissants', emoji: '🥐', price: '2.40€', was: '3.00€', stock: 14, check: 0.15 },
    { name: 'Pain Tradition', emoji: '🥖', price: '1.80€', was: '2.50€', stock: 8, check: 0.45 },
    { name: 'Pain aux céréales', emoji: '🌾', price: '2.66€', was: '3.80€', stock: 6, check: 0.75 },
  ];
  return (
    <ScreenChrome>
      <div style={{ padding: '14px 16px 8px' }}>
        <div style={{ fontSize: 9, letterSpacing: 1.5, color: GOLD, fontWeight: 700 }}>PANIER FLASH</div>
        <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 22, lineHeight: 1.05, marginTop: 4 }}>Invendus du soir</div>
        <div style={{ fontSize: 9, color: CREAM, opacity: 0.55, marginTop: 4 }}>Sélection automatique · −30 %</div>
      </div>
      <div style={{ padding: '6px 14px', display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {items.map((it, i) => {
          const checked = progress > it.check;
          return (
            <div key={it.name}
              style={{
                border: `1px solid ${checked ? GOLD : GOLD_DIM + '55'}`,
                background: checked ? `${GOLD}10` : 'transparent',
                borderRadius: 12,
                padding: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                transition: 'all .3s',
              }}>
              <div style={{
                width: 20, height: 20, borderRadius: 6,
                border: `1.5px solid ${checked ? GOLD : GOLD_DIM}`,
                background: checked ? GOLD : 'transparent',
                color: SCREEN_BG,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700,
                transition: 'all .25s'
              }}>{checked ? '✓' : ''}</div>
              <div style={{ fontSize: 18 }}>{it.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, fontWeight: 600 }}>{it.name}</div>
                <div style={{ fontSize: 9, marginTop: 2 }}>
                  <span style={{ color: CREAM, opacity: 0.4, textDecoration: 'line-through', marginRight: 4 }}>{it.was}</span>
                  <span style={{ color: GOLD, fontWeight: 600 }}>{it.price}</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: checked ? GOLD : CREAM }}>{it.stock}</div>
                <div style={{ fontSize: 7, color: CREAM, opacity: 0.4 }}>stock</div>
              </div>
            </div>
          );
        })}

        <div style={{ marginTop: 'auto', padding: '8px 0 4px', borderTop: `1px solid ${GOLD_DIM}33`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 8, color: CREAM, opacity: 0.55, letterSpacing: 1 }}>TOTAL PANIER</div>
            <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 18, color: GOLD }}>
              {Math.round(29 + progress * 38)}<span style={{ fontSize: 12 }}>€</span>
            </div>
          </div>
          <div style={{
            padding: '8px 14px', borderRadius: 999,
            background: progress > 0.85 ? GOLD : `${GOLD}33`,
            color: progress > 0.85 ? SCREEN_BG : GOLD,
            fontSize: 10, fontWeight: 700, letterSpacing: 0.5,
            transition: 'all .3s'
          }}>Valider →</div>
        </div>
      </div>
    </ScreenChrome>
  );
}

// ————— SCREEN C: Notification waves (Phase 2 - Étape C) —————
function ScreenNotify() {
  return (
    <ScreenChrome>
      <div style={{ padding: '18px 18px 0', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div style={{ fontSize: 9, letterSpacing: 1.5, color: GREEN, fontWeight: 700, marginTop: 10 }}>● PANIER PUBLIÉ</div>
        <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 22, lineHeight: 1.05, marginTop: 10 }}>Vos clients<br/>sont prévenus</div>

        {/* Concentric waves */}
        <div style={{ position: 'relative', width: 170, height: 170, marginTop: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {[0, 1, 2, 3].map(i => (
            <div key={i} style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              border: `1.5px solid ${GOLD}`,
              animation: `sm-wave 2.2s cubic-bezier(.2,.7,.3,1) ${i * 0.5}s infinite`,
              opacity: 0,
            }} />
          ))}
          <div style={{
            width: 56, height: 56, borderRadius: '50%',
            background: `linear-gradient(135deg, ${GOLD}, ${GOLD_SOFT})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 0 30px ${GOLD}66`, color: SCREEN_BG, fontSize: 22
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16v12H5.5L4 20V4z"/>
            </svg>
          </div>
        </div>

        <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{
              width: 34, height: 34, borderRadius: '50%',
              background: [`${GREEN}33`, `${GOLD}33`, `${CREAM}22`][i],
              border: `1px solid ${GOLD_DIM}66`,
              fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
              animation: `sm-pop 2.4s ease-in-out ${0.4 + i * 0.25}s infinite`
            }}>
              {['👤', '👩', '🧑'][i]}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 18, padding: '10px 14px', background: `${GREEN}18`, border: `1px solid ${GREEN}55`, borderRadius: 12, width: '100%' }}>
          <div style={{ fontSize: 9, color: GREEN, letterSpacing: 1, fontWeight: 700 }}>NOTIFICATIONS ENVOYÉES</div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 26, color: CREAM, marginTop: 2 }}>342 <span style={{ fontSize: 13, color: CREAM, opacity: 0.6 }}>clients à proximité</span></div>
        </div>
      </div>
    </ScreenChrome>
  );
}

// ————— SCREEN D: Rapport IA (Levain) —————
function ScreenRapport() {
  return (
    <ScreenChrome>
      <div style={{ padding: '16px 18px 8px' }}>
        <div style={{ fontSize: 9, letterSpacing: 1.5, color: GOLD, fontWeight: 700 }}>LEVAIN · Votre assistant boulanger</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: 4 }}>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 24, lineHeight: 1 }}>Rapport du soir</div>
          <div style={{ display: 'flex', gap: 6 }}>
            <div style={{ width: 22, height: 22, borderRadius: 6, border: `1px solid ${GOLD_DIM}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: GOLD }}>📅</div>
            <div style={{ width: 22, height: 22, borderRadius: 6, border: `1px solid ${GOLD_DIM}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: GOLD }}>×</div>
          </div>
        </div>
        <div style={{ fontSize: 9, color: GREEN, marginTop: 6 }}>● IA Levain · Données réelles</div>
      </div>
      <div style={{ padding: '12px 16px', flex: 1 }}>
        <div style={{ border: `1px solid ${GOLD_DIM}55`, borderRadius: 14, padding: '22px 18px', textAlign: 'center' }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: `${GOLD}22`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, color: GOLD }}>✦</div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 17, marginTop: 12 }}>Levain est prêt</div>
          <div style={{ fontSize: 10, color: CREAM, opacity: 0.6, marginTop: 8, lineHeight: 1.5 }}>
            Bilan · Score · Plan de production · <span style={{ color: CREAM, opacity: 1 }}>Briefing matin pour vendredi 24 avril</span>
          </div>
          <div style={{
            marginTop: 16, padding: '10px 14px',
            background: `linear-gradient(135deg, ${GOLD}, ${GOLD_SOFT})`,
            borderRadius: 10, color: SCREEN_BG, fontSize: 11, fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            ✦ Analyser avec Levain
          </div>
        </div>

        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            { k: 'Score du jour', v: '92', unit: '/100', color: GREEN },
            { k: 'Prévu demain', v: '418', unit: '€', color: GOLD },
          ].map(x => (
            <div key={x.k} style={{ border: `1px solid ${GOLD_DIM}33`, borderRadius: 10, padding: 10 }}>
              <div style={{ fontSize: 8, letterSpacing: 1, color: CREAM, opacity: 0.5, fontWeight: 600 }}>{x.k.toUpperCase()}</div>
              <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 22, color: x.color, marginTop: 2 }}>{x.v}<span style={{ fontSize: 11, opacity: 0.7 }}>{x.unit}</span></div>
            </div>
          ))}
        </div>
      </div>
    </ScreenChrome>
  );
}

// ————— SCREEN E: Dashboard analyse —————
function ScreenAnalyse() {
  const rows = [
    { day: 'Lundi', n: '5 jours', ca: '1 626', rate: 2.4, loss: '22', rateColor: GREEN },
    { day: 'Mardi', n: '3 jours', ca: '1 559', rate: 4.0, loss: '30', rateColor: GREEN },
    { day: 'Jeudi', n: '4 jours', ca: '1 800', rate: 5.2, loss: '37', rateColor: GOLD, highlight: true },
  ];
  return (
    <ScreenChrome>
      <div style={{ padding: '14px 18px 4px' }}>
        <div style={{ fontSize: 9, letterSpacing: 1.5, color: CREAM, opacity: 0.5, fontWeight: 600 }}>ANALYSE</div>
        <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 24, lineHeight: 1, marginTop: 2 }}>Dashboard</div>

        <div style={{ marginTop: 12, display: 'flex', background: `${GOLD_DIM}18`, borderRadius: 10, padding: 3, border: `1px solid ${GOLD_DIM}33` }}>
          {['📊', '📅', '🔥'].map((e, i) => (
            <div key={i} style={{
              flex: 1, textAlign: 'center', padding: '8px 0', borderRadius: 8,
              background: i === 1 ? `${GOLD}22` : 'transparent',
              borderBottom: i === 1 ? `2px solid ${GOLD}` : 'none',
              fontSize: 14,
            }}>{e}</div>
          ))}
        </div>
      </div>

      <div style={{ padding: '10px 16px 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: CREAM }}>
          <span style={{ color: GOLD }}>📅</span>
          <span style={{ fontFamily: '"Instrument Serif", serif', fontSize: 13 }}>Récapitulatif par jour</span>
        </div>
        <div style={{ fontSize: 8, color: CREAM, opacity: 0.5 }}>21 jours analysés</div>
      </div>

      <div style={{ padding: '6px 14px', display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {rows.map((r, i) => (
          <div key={r.day} style={{
            border: `1px solid ${r.highlight ? GOLD : GOLD_DIM + '33'}`,
            background: r.highlight ? `${GOLD}10` : 'transparent',
            borderRadius: 10, padding: '8px 12px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 13, color: r.highlight ? GOLD : CREAM }}>{r.day}</div>
                <div style={{ fontSize: 8, color: CREAM, opacity: 0.5 }}>{r.n}</div>
              </div>
              <span style={{ color: GOLD, opacity: 0.5 }}>⌄</span>
            </div>
            <div style={{ marginTop: 6, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, fontSize: 9 }}>
              <div>
                <div style={{ color: CREAM, opacity: 0.5, fontSize: 7, letterSpacing: 0.5 }}>CA MOY.</div>
                <div style={{ color: GOLD, fontWeight: 600, fontSize: 11 }}>{r.ca}€</div>
              </div>
              <div>
                <div style={{ color: CREAM, opacity: 0.5, fontSize: 7, letterSpacing: 0.5 }}>INVENDU</div>
                <div style={{ color: r.rateColor, fontWeight: 600, fontSize: 11 }}>{r.rate}%</div>
              </div>
              <div>
                <div style={{ color: CREAM, opacity: 0.5, fontSize: 7, letterSpacing: 0.5 }}>PERTE</div>
                <div style={{ color: r.highlight ? RED_SOFT : CREAM, fontWeight: 600, fontSize: 11 }}>{r.loss}€</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ScreenChrome>
  );
}

Object.assign(window, { ScreenDashboard, ScreenSelect, ScreenNotify, ScreenRapport, ScreenAnalyse });
