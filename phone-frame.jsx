// Phone frame — flat 2D (no rotation in new spec; phone scales instead)
// Keep it simple and seamless, no 3D seams.
function PhoneFrame({ children, style }) {
  return (
    <div
      style={{
        position: 'relative',
        width: 340,
        height: 700,
        borderRadius: 46,
        background: 'linear-gradient(180deg, #2a2118, #0e0906)',
        padding: 8,
        boxShadow: `
          0 40px 80px -20px rgba(25, 15, 5, 0.55),
          0 20px 40px -10px rgba(25, 15, 5, 0.35),
          inset 0 0 0 1.5px rgba(232, 185, 89, 0.28),
          inset 0 1px 0 rgba(255, 230, 180, 0.15)
        `,
        ...style,
      }}
    >
      {/* Inner bezel ring */}
      <div style={{
        position: 'absolute', inset: 6, borderRadius: 40,
        boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.9)',
        pointerEvents: 'none', zIndex: 3,
      }} />
      {/* Side buttons */}
      <div style={{ position: 'absolute', left: -2, top: 120, width: 2.5, height: 36, background: '#1a120a', borderRadius: 2 }} />
      <div style={{ position: 'absolute', left: -2, top: 170, width: 2.5, height: 56, background: '#1a120a', borderRadius: 2 }} />
      <div style={{ position: 'absolute', left: -2, top: 240, width: 2.5, height: 56, background: '#1a120a', borderRadius: 2 }} />
      <div style={{ position: 'absolute', right: -2, top: 180, width: 2.5, height: 80, background: '#1a120a', borderRadius: 2 }} />

      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 38, overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  );
}
window.PhoneFrame = PhoneFrame;
