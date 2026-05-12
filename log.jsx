// PeakForm — Lifestyle hub

function LifestyleScreen({ go, openSheet }) {
  return (
    <div className="pf-screen">
      <div className="pf-pad" style={{ paddingTop: 4 }}>
        <div className="pf-h1" style={{ marginBottom: 4, fontWeight: 700 }}>Lifestyle</div>
        <div className="pf-meta" style={{ marginBottom: 22 }}>Stack peptides with the rest of your routine.</div>

        {/* Big hero — Workout */}
        <div className="pf-card" onClick={() => go('workout')} style={{ marginBottom: 14, padding: 20, background: 'linear-gradient(135deg, #0B0C0F 0%, #1A1D24 100%)', color: '#F4F5F7', border: 0, position: 'relative', overflow: 'hidden', cursor: 'pointer' }}>
          <div style={{ position: 'absolute', right: -30, top: -30, width: 180, height: 180, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(107,91,255,0.45), transparent 70%)', filter: 'blur(6px)' }}/>
          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.6, fontWeight: 700, marginBottom: 12 }}>
              <span style={{ color: 'var(--accent-strong)' }}>{Ic.dumbbell(14)}</span> Training
            </div>
            <div className="pf-h2" style={{ color: '#F4F5F7' }}>Workout Tracker</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 6, marginBottom: 18 }}>Plans, PRs, volume — synced to your protocol.</div>
            <button className="pf-btn" style={{ background: 'var(--accent-strong)', color: '#fff', height: 42, fontSize: 13 }}>Open tracker {Ic.arrowR(14)}</button>
          </div>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
          <LifeTile icon={Ic.steak(20)} color="#FF6B3D" label="Nutrition" sub="Log meals & macros" onClick={() => go('nutrition')}/>
          <LifeTile icon={Ic.drop(20)} color="#5A7CFF" label="Hydration" sub="1.6 / 2.5 L today"/>
          <LifeTile icon={Ic.moon(20)} color="#9F7CFF" label="Sleep" sub="7h 24m last night"/>
          <LifeTile icon={Ic.steps(20)} color="#2BB673" label="Activity" sub="8.4k steps"/>
        </div>

        {/* Daily check-in */}
        <SectionHead title="Daily check-in"/>
        <div className="pf-card" style={{ padding: 18, marginBottom: 22 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 12 }}>How do you feel today?</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
            {[
              { e: '😣', l: 'Bad' },
              { e: '😐', l: 'Meh' },
              { e: '🙂', l: 'OK' },
              { e: '😊', l: 'Good' },
              { e: '🤩', l: 'Great' },
            ].map(m => (
              <button key={m.l} style={{ flex: 1, padding: '12px 0', borderRadius: 14, border: '1px solid var(--hairline)', background: 'var(--surface-2)', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 24 }}>{m.e}</span>
                <span style={{ fontSize: 10, color: 'var(--ink-3)', fontWeight: 600 }}>{m.l}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Shop CTA */}
        <SectionHead title="Stack & save"/>
        <div onClick={() => go('shop')} style={{ background: 'var(--ink)', color: 'var(--bg)', borderRadius: 22, padding: 18, marginBottom: 22, display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}>
          <div style={{ width: 50, height: 50, borderRadius: 14, background: 'var(--accent-strong)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{Ic.bag(22)}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.6, fontWeight: 700 }}>Peakform Solutions</div>
            <div className="pf-h3" style={{ color: 'var(--bg)', marginTop: 2 }}>Recovery stack — 15% off</div>
            <div className="pf-meta" style={{ color: 'rgba(255,255,255,0.55)', marginTop: 2 }}>Curated peptides for your goals</div>
          </div>
          {Ic.arrowR(18)}
        </div>

        {/* Library link */}
        <button onClick={() => go('library')} className="pf-card" style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 14, padding: 16, cursor: 'pointer', textAlign: 'left' }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--accent-tint)', color: 'var(--accent-strong)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.book(18)}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Research library</div>
            <div className="pf-meta" style={{ marginTop: 2 }}>340+ peer-reviewed peptide studies</div>
          </div>
          {Ic.arrowR(14)}
        </button>

        <div style={{ height: 40 }}/>
      </div>
    </div>
  );
}

function LifeTile({ icon, color, label, sub, onClick }) {
  return (
    <div className="pf-tile" style={{ padding: 16, cursor: onClick ? 'pointer' : 'default' }} onClick={onClick}>
      <div style={{ width: 36, height: 36, borderRadius: 11, background: `${color}1f`, color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>{icon}</div>
      <div style={{ fontWeight: 700, fontSize: 15 }}>{label}</div>
      <div className="pf-meta" style={{ marginTop: 2 }}>{sub}</div>
    </div>
  );
}

Object.assign(window, { LifestyleScreen });
