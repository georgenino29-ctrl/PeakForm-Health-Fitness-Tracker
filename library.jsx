// PeakForm — Home (previous design styling + peptide functions)

function HomeScreen({ go, openSheet, peptide }) {
  const hasMeds = peptide.medications && peptide.medications.length > 0;

  return (
    <div className="pf-screen">
      <div className="pf-pad" style={{ paddingTop: 4 }}>
        {/* Greeting */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 18 }}>
          <div>
            <div className="pf-meta" style={{ marginBottom: 4 }}>Monday, May 11</div>
            <div className="pf-h1">Good morning,<br/><span className="display" style={{ fontSize: 36, fontStyle: 'italic' }}>Alex</span></div>
          </div>
        </div>

        {/* Hero: Next dose ring + side stats */}
        <div className="pf-card" style={{ marginBottom: 14, padding: 20, overflow: 'hidden' }}>
          {hasMeds ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div style={{ position: 'relative', width: 124, height: 124, flexShrink: 0, cursor: 'pointer' }} onClick={() => go('nextshot')}>
                <Ring size={124} stroke={10} value={0.62}/>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div className="display" style={{ fontSize: 30, lineHeight: 1 }}>9h <span style={{ fontSize: 14, color: 'var(--ink-3)' }}>22m</span></div>
                  <div className="pf-meta" style={{ marginTop: 2 }}>til next dose</div>
                </div>
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <MiniRow icon={Ic.vial(16)} label="Last" value="BPC-157" unit="14h" pct={0.6}/>
                <MiniRow icon={Ic.pulse ? Ic.pulse(16) : Ic.sparkle(16)} label="Level" value="Steady" unit="in range" pct={0.78} color="#2BB673"/>
                <MiniRow icon={Ic.check(16)} label="Adherence" value="94" unit="%" pct={0.94}/>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '8px 0' }}>
              <div style={{ width: 88, height: 88, margin: '0 auto 14px', borderRadius: '50%', background: 'var(--accent)', color: 'var(--accent-ink)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.vial(38)}</div>
              <div className="pf-h2" style={{ marginBottom: 6 }}>Start your protocol</div>
              <div className="pf-meta" style={{ marginBottom: 14 }}>Add a peptide to begin tracking doses & effects.</div>
              <button className="pf-btn accent" onClick={openSheet}>{Ic.plus(16)} Add medication</button>
            </div>
          )}
        </div>

        {/* Coach */}
        <div className="coach-card" style={{ marginBottom: 22 }}>
          <div className="coach-mark"/>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--accent)', color: '#0B0C0F', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{Ic.sparkle(16)}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.6, fontWeight: 600, marginBottom: 6 }}>PeakForm Coach</div>
              <div style={{ fontSize: 15, lineHeight: 1.4 }}>You're 12 days into BPC-157. <span style={{ color: 'var(--accent)' }}>Most users feel effects by day 14.</span></div>
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <button className="pf-btn sm" style={{ background: 'var(--accent)', color: '#0B0C0F' }} onClick={() => go('insights')}>See insights</button>
                <button className="pf-btn sm" style={{ background: 'transparent', color: '#F4F5F7', border: '1px solid rgba(255,255,255,0.18)' }} onClick={() => go('library')}>Research</button>
              </div>
            </div>
          </div>
        </div>

        {/* Today's stats grid */}
        <SectionHead title="Today" action={hasMeds ? "View log" : null} onAction={() => go('track')}/>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
          <BigTile icon={Ic.flame(20)} label="Streak" value={hasMeds ? 12 : 0} unit="days" sub="protocol" pct={0.6}/>
          <BigTile icon={Ic.vial(20)} label="Active" value={hasMeds ? 1 : 0} unit="meds" sub={hasMeds ? 'BPC-157' : '—'} pct={hasMeds ? 0.5 : 0} color="#6B5BFF"/>
          <BigTile icon={Ic.check(20)} label="Adherence" value={hasMeds ? '94' : '—'} unit="%" sub="last 30d" pct={0.94} color="#2BB673" trend/>
          <BigTile icon={Ic.dumbbell(20)} label="Weight" value="174.2" unit="lb" sub="−1.8 this wk" pct={0.72} color="#2BB673" trend/>
        </div>

        {/* Application site */}
        {hasMeds && (
          <>
            <SectionHead title="Application site"/>
            <div className="pf-card" style={{ marginBottom: 22, padding: 16, display: 'flex', alignItems: 'center', gap: 16 }}>
              <BodyDiagram active="abdomen-r"/>
              <div style={{ flex: 1 }}>
                <div className="pf-section-title">Last injection</div>
                <div style={{ fontWeight: 600, fontSize: 16, marginTop: 4 }}>Right abdomen</div>
                <div className="pf-meta" style={{ marginTop: 2, marginBottom: 12 }}>14h ago · rotate L next</div>
                {[
                  { l: 'Abdomen L', d: '3d', dot: 'var(--accent)' },
                  { l: 'Abdomen R', d: '14h', dot: '#FF6B3D' },
                  { l: 'Thigh L', d: '6d', dot: '#5A7CFF' },
                ].map(s => (
                  <div key={s.l} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, marginBottom: 6 }}>
                    <span style={{ width: 6, height: 6, borderRadius: 3, background: s.dot }}/>
                    <span style={{ color: 'var(--ink-2)', flex: 1 }}>{s.l}</span>
                    <span className="num" style={{ color: 'var(--ink-3)' }}>{s.d}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* More */}
        <SectionHead title="More"/>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
          <RowLink icon={Ic.sparkle(18)} title="AI Insights" sub="Personalized analysis" onClick={() => go('insights')}/>
          <RowLink icon={Ic.book ? Ic.book(18) : Ic.sparkle(18)} title="Research Library" sub="Studies & protocols" onClick={() => go('library')}/>
          <RowLink icon={Ic.dumbbell(18)} title="Workout Tracker" sub="Stack training with peptides" onClick={() => go('workout')}/>
        </div>

        {/* Shop teaser */}
        <SectionHead title="Featured · Shop" action="Browse all" onAction={() => go('shop')}/>
        <div onClick={() => go('shop')} style={{ background: 'var(--ink)', color: 'var(--bg)', borderRadius: 22, padding: 18, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0B0C0F' }}>{Ic.bag(24)}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.6, fontWeight: 600 }}>Peakform Solutions</div>
            <div className="pf-h3" style={{ color: 'var(--bg)', marginTop: 2 }}>Recovery stack — 15% off</div>
            <div className="pf-meta" style={{ color: 'rgba(255,255,255,0.55)', marginTop: 2 }}>Curated peptides for your goals</div>
          </div>
          {Ic.arrowR(18)}
        </div>

        <div style={{ height: 40 }}/>
      </div>
    </div>
  );
}

function MiniRow({ icon, label, value, unit, pct, color }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-3)', fontSize: 12 }}>
          <span style={{ color: color || 'var(--ink-2)' }}>{icon}</span>{label}
        </div>
        <div className="num" style={{ fontSize: 13, fontWeight: 600 }}>
          {value}<span style={{ color: 'var(--ink-3)', fontWeight: 400, marginLeft: 4 }}>{unit}</span>
        </div>
      </div>
      <div className="bar"><i style={{ width: `${Math.min(100, pct * 100)}%`, background: color || 'var(--accent)' }}/></div>
    </div>
  );
}

function BigTile({ icon, label, value, unit, sub, pct, color, trend }) {
  return (
    <div className="pf-tile">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ width: 30, height: 30, borderRadius: 10, background: 'var(--surface-2)', color: color || 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
        <div className="pf-meta" style={{ fontSize: 11 }}>{label}</div>
      </div>
      <div className="display" style={{ fontSize: 32, lineHeight: 1 }}>
        {value}<span style={{ fontSize: 12, color: 'var(--ink-3)', marginLeft: 3 }}>{unit}</span>
      </div>
      <div className="pf-meta" style={{ marginTop: 6, color: trend ? 'var(--good)' : 'var(--ink-3)' }}>{sub}</div>
      <div className="bar" style={{ marginTop: 10 }}><i style={{ width: `${Math.min(100, pct * 100)}%`, background: color || 'var(--accent)' }}/></div>
    </div>
  );
}

function RowLink({ icon, title, sub, onClick }) {
  return (
    <button onClick={onClick} className="pf-card" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 14, cursor: 'pointer', textAlign: 'left' }}>
      <div style={{ width: 38, height: 38, borderRadius: 12, background: 'var(--surface-2)', color: 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 15 }}>{title}</div>
        {sub && <div className="pf-meta" style={{ marginTop: 2 }}>{sub}</div>}
      </div>
      {Ic.arrowR(16)}
    </button>
  );
}

// Simple body diagram (front silhouette with injection markers)
function BodyDiagram({ active }) {
  const dots = {
    'abdomen-l': { x: 38, y: 78, color: 'var(--accent)' },
    'abdomen-r': { x: 56, y: 78, color: '#FF6B3D' },
    'thigh-l':   { x: 40, y: 122, color: '#5A7CFF' },
  };
  return (
    <svg width="84" height="160" viewBox="0 0 94 170">
      <g fill="none" stroke="var(--ink-3)" strokeWidth="1.2" opacity="0.55">
        <circle cx="47" cy="16" r="11"/>
        <path d="M30 32 Q47 28 64 32 L67 70 Q60 78 47 78 Q34 78 27 70 Z"/>
        <path d="M28 35 Q18 50 16 78 L22 80 Q26 56 30 42"/>
        <path d="M66 35 Q76 50 78 78 L72 80 Q68 56 64 42"/>
        <path d="M34 82 Q34 110 32 140 L42 142 Q43 110 44 84 Z"/>
        <path d="M60 82 Q60 110 62 140 L52 142 Q51 110 50 84 Z"/>
      </g>
      {Object.entries(dots).map(([k, d]) => (
        <circle key={k} cx={d.x} cy={d.y} r={active === k ? 6 : 4}
                fill={d.color}
                stroke={active === k ? 'var(--bg-elev)' : 'none'} strokeWidth="2"
                opacity={active === k ? 1 : 0.7}/>
      ))}
    </svg>
  );
}

Object.assign(window, { HomeScreen, BodyDiagram });
