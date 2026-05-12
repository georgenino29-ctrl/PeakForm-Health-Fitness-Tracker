// PeakForm — Log workout (active session)

function LogScreen({ go }) {
  const [activeSet, setActiveSet] = React.useState({ ex: 0, set: 1 });
  const [resting, setResting] = React.useState(false);
  const [restTime, setRestTime] = React.useState(90);
  const [elapsed, setElapsed] = React.useState(1247); // seconds

  React.useEffect(() => {
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, []);

  React.useEffect(() => {
    if (!resting) return;
    const t = setInterval(() => setRestTime(r => Math.max(0, r - 1)), 1000);
    return () => clearInterval(t);
  }, [resting]);

  const fmt = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

  const exercises = [
    { name: 'Bench Press', sets: [{w:135,r:10,d:true},{w:155,r:8,d:true},{w:175,r:6,d:true},{w:175,r:6,d:false}], done: 3, total: 4 },
    { name: 'Incline DB Press', sets: [{w:50,r:10},{w:50,r:10},{w:55,r:8}], done: 0, total: 3 },
    { name: 'Overhead Press', sets: [{w:95,r:8}], done: 0, total: 3 },
    { name: 'Cable Flies', sets: [{w:30,r:12}], done: 0, total: 3 },
    { name: 'Tricep Pushdown', sets: [{w:50,r:12}], done: 0, total: 3 },
  ];

  const completed = exercises.reduce((a,e) => a + e.done, 0);
  const total = exercises.reduce((a,e) => a + e.total, 0);

  return (
    <div className="pf-screen" style={{ paddingBottom: 20 }}>
      <div className="pf-pad" style={{ paddingTop: 4 }}>
        {/* Top header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <button onClick={() => go('home')} className="pf-iconbtn">{Ic.close(18)}</button>
          <div style={{ textAlign: 'center' }}>
            <div className="pf-section-title">In progress</div>
            <div className="mono" style={{ fontSize: 18, fontWeight: 600, marginTop: 2 }}>{fmt(elapsed)}</div>
          </div>
          <button className="pf-iconbtn">{Ic.settings(18)}</button>
        </div>

        {/* Workout title */}
        <div style={{ marginBottom: 14 }}>
          <div className="pf-h1">Upper Push</div>
          <div style={{ display: 'flex', gap: 12, marginTop: 8, color: 'var(--ink-3)', fontSize: 13 }}>
            <span>{completed}/{total} sets</span>
            <span>·</span>
            <span className="mono">12,840 lb lifted</span>
          </div>
          <div className="bar" style={{ marginTop: 10 }}><i style={{ width: `${(completed/total)*100}%` }}/></div>
        </div>

        {/* Rest timer (when resting) */}
        {resting && (
          <div className="pf-card" style={{ marginBottom: 14, padding: 18, background: 'var(--accent)', color: '#0B0C0F', border: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600, opacity: 0.7 }}>Resting</div>
                <div className="display" style={{ fontSize: 44, lineHeight: 1, marginTop: 4 }}>{fmt(restTime)}</div>
              </div>
              <button onClick={() => { setResting(false); setRestTime(90); }} style={{ height: 44, padding: '0 18px', borderRadius: 22, background: '#0B0C0F', color: 'var(--accent)', border: 0, fontWeight: 600, cursor: 'pointer' }}>Skip</button>
            </div>
          </div>
        )}

        {/* Current exercise */}
        <div className="pf-card" style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
            <div>
              <div className="pf-section-title" style={{ marginBottom: 4 }}>Now · 1 of 5</div>
              <div className="pf-h2">Bench Press</div>
              <div className="pf-meta" style={{ marginTop: 2 }}>Barbell · Chest</div>
            </div>
            <button className="pf-iconbtn">{Ic.play(16)}</button>
          </div>

          {/* sets table */}
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '40px 1fr 1fr 56px', fontSize: 11, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, padding: '6px 0' }}>
              <span>Set</span><span>Weight</span><span>Reps</span><span></span>
            </div>
            {exercises[0].sets.map((s, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '40px 1fr 1fr 56px', alignItems: 'center', padding: '10px 0', borderTop: '0.5px solid var(--hairline)' }}>
                <span style={{ fontWeight: 600, color: s.d ? 'var(--ink-3)' : 'var(--ink)' }}>{i+1}</span>
                <span className="num" style={{ fontWeight: 600 }}>{s.w} <span style={{ color: 'var(--ink-3)', fontWeight: 400 }}>lb</span></span>
                <span className="num" style={{ fontWeight: 600 }}>{s.r}</span>
                <button onClick={() => { if (!s.d) { setResting(true); setRestTime(90); } }} style={{
                  width: 36, height: 36, borderRadius: 12,
                  background: s.d ? 'var(--accent)' : 'var(--surface-2)',
                  color: s.d ? '#0B0C0F' : 'var(--ink-3)',
                  border: s.d ? 0 : '0.5px solid var(--hairline)',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>{s.d ? Ic.check(16) : Ic.check(16)}</button>
              </div>
            ))}
            <button style={{ width: '100%', marginTop: 10, height: 40, borderRadius: 12, background: 'var(--surface-2)', border: '0.5px dashed var(--hairline-2)', color: 'var(--ink-3)', fontWeight: 500, cursor: 'pointer' }}>+ Add set</button>
          </div>
        </div>

        {/* Up next */}
        <SectionHead title="Up next" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
          {exercises.slice(1).map((e, i) => (
            <div key={i} className="pf-tile" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-3)' }}>{Ic.dumbbell(18)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{e.name}</div>
                <div className="pf-meta" style={{ marginTop: 2 }}>{e.total} sets · {e.sets[0].w} lb × {e.sets[0].r}</div>
              </div>
              <span className="pf-pill" style={{ fontSize: 11 }}>{e.total}×</span>
            </div>
          ))}
        </div>

        <button className="pf-btn accent" style={{ width: '100%', marginBottom: 14 }} onClick={() => go('detail')}>Finish workout {Ic.check(16)}</button>
      </div>
    </div>
  );
}

Object.assign(window, { LogScreen });
