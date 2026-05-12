// PeakForm — Workout detail (post-session summary)

function DetailScreen({ go }) {
  const muscles = [
    { name: 'Chest', pct: 100 },
    { name: 'Shoulders', pct: 70 },
    { name: 'Triceps', pct: 85 },
    { name: 'Core', pct: 20 },
  ];

  return (
    <div className="pf-screen">
      <div className="pf-pad" style={{ paddingTop: 4 }}>
        {/* Top header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <button onClick={() => go('home')} className="pf-iconbtn">{Ic.arrowL(18)}</button>
          <button className="pf-iconbtn">{Ic.settings(18)}</button>
        </div>

        <div style={{ marginBottom: 18 }}>
          <div className="pf-section-title" style={{ marginBottom: 6 }}>Yesterday · 7:14 PM</div>
          <div className="pf-h1">Upper Push</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
            <span className="pf-pill accent">PR · Bench 175×6</span>
            <span className="pf-pill">52 min</span>
            <span className="pf-pill">RPE 8</span>
          </div>
        </div>

        {/* Headline stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 18 }}>
          <StatCell big="12,840" unit="lb" label="Volume" />
          <StatCell big="18" unit="" label="Sets" />
          <StatCell big="384" unit="kcal" label="Burn" />
        </div>

        {/* Heart rate chart */}
        <div className="pf-card" style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div>
              <div className="pf-section-title">Heart rate</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
                <span className="display" style={{ fontSize: 30, lineHeight: 1 }}>132</span>
                <span style={{ color: 'var(--ink-3)', fontSize: 13 }}>avg bpm · 168 max</span>
              </div>
            </div>
            <div style={{ color: 'var(--rose)' }}>{Ic.heart(22)}</div>
          </div>
          <Sparkline data={[80,82,95,110,118,135,142,128,138,150,165,158,140,148,160,135,128,122,110]} width={300} height={70} color="#FF4D7A" />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11, color: 'var(--ink-3)' }}>
            <span>0</span><span>13</span><span>26</span><span>39</span><span>52 min</span>
          </div>
        </div>

        {/* Muscles worked */}
        <div className="pf-card" style={{ marginBottom: 14 }}>
          <div className="pf-section-title" style={{ marginBottom: 12 }}>Muscles worked</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {muscles.map(m => (
              <div key={m.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 13 }}>
                  <span style={{ fontWeight: 500 }}>{m.name}</span>
                  <span className="num" style={{ color: 'var(--ink-3)' }}>{m.pct}%</span>
                </div>
                <div className="bar"><i style={{ width: `${m.pct}%` }}/></div>
              </div>
            ))}
          </div>
        </div>

        {/* Exercise log */}
        <SectionHead title="Exercises" />
        <div className="pf-card" style={{ marginBottom: 14, padding: 0, overflow: 'hidden' }}>
          {[
            { n: 'Bench Press', sets: '4 × 6–10', vol: '4,140 lb', pr: true },
            { n: 'Incline DB Press', sets: '3 × 8–10', vol: '2,640 lb' },
            { n: 'Overhead Press', sets: '3 × 8', vol: '2,280 lb' },
            { n: 'Cable Flies', sets: '3 × 12', vol: '1,080 lb' },
            { n: 'Tricep Pushdown', sets: '3 × 12', vol: '1,800 lb' },
            { n: 'Plank', sets: '3 × 45s', vol: '—' },
          ].map((e, i, a) => (
            <div key={e.n} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', borderBottom: i < a.length - 1 ? '0.5px solid var(--hairline)' : 0 }}>
              <div style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--surface-2)', color: 'var(--ink-3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.dumbbell(16)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>{e.n}{e.pr && <span className="pf-pill accent" style={{ height: 18, fontSize: 9, padding: '0 6px' }}>PR</span>}</div>
                <div className="pf-meta" style={{ marginTop: 2 }}>{e.sets} · {e.vol}</div>
              </div>
              {Ic.arrowR(14)}
            </div>
          ))}
        </div>

        {/* AI coach note */}
        <div className="coach-card" style={{ marginBottom: 22 }}>
          <div className="coach-mark"/>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <div style={{ width: 30, height: 30, borderRadius: 9, background: 'var(--accent)', color: '#0B0C0F', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{Ic.sparkle(14)}</div>
            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.6, fontWeight: 600, marginBottom: 4 }}>Coach insight</div>
              <div style={{ fontSize: 14, lineHeight: 1.4 }}>Volume up <span style={{ color: 'var(--accent)' }}>+9%</span> vs last week. Bench progressing well — consider a deload week 8.</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 30 }}>
          <button className="pf-btn ghost" style={{ flex: 1 }}>Share</button>
          <button className="pf-btn" style={{ flex: 1 }}>Repeat</button>
        </div>
      </div>
    </div>
  );
}

function StatCell({ big, unit, label }) {
  return (
    <div className="pf-tile" style={{ padding: 14 }}>
      <div className="display" style={{ fontSize: 26, lineHeight: 1 }}>{big}<span style={{ fontSize: 11, color: 'var(--ink-3)', marginLeft: 3 }}>{unit}</span></div>
      <div className="pf-meta" style={{ marginTop: 6, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{label}</div>
    </div>
  );
}

Object.assign(window, { DetailScreen });
