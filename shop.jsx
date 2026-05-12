// PeakForm — Schedule / Reminders

function ScheduleScreen({ go }) {
  const [day, setDay] = React.useState(1); // index in week
  const week = [
    { dn: 'Sun', dd: 10, has: true },
    { dn: 'Mon', dd: 11, has: true, active: true },
    { dn: 'Tue', dd: 12, has: false },
    { dn: 'Wed', dd: 13, has: true },
    { dn: 'Thu', dd: 14, has: false },
    { dn: 'Fri', dd: 15, has: true },
    { dn: 'Sat', dd: 16, has: true },
  ];

  const events = [
    { time: '6:30 AM', kind: 'Workout', title: 'Upper Push', sub: '52 min · gym', accent: true, icon: Ic.dumbbell(18) },
    { time: '8:00 AM', kind: 'Meal', title: 'Breakfast', sub: 'Protein 38g · 480 kcal', icon: Ic.apple(18) },
    { time: '10:00 AM', kind: 'Reminder', title: 'Take peptides', sub: 'BPC-157 · morning dose', icon: Ic.sparkle(16), pill: 'Recovery' },
    { time: '12:30 PM', kind: 'Meal', title: 'Lunch', sub: 'Plan: 650 kcal · 45g protein', icon: Ic.apple(18) },
    { time: '6:30 PM', kind: 'Reminder', title: 'Drink water', sub: '0.8 L remaining', icon: Ic.drop(16) },
    { time: '10:30 PM', kind: 'Sleep', title: 'Wind down', sub: 'Lights, no phone', icon: Ic.moon(18) },
  ];

  return (
    <div className="pf-screen">
      <div className="pf-pad" style={{ paddingTop: 4 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 18 }}>
          <div>
            <div className="pf-meta">This week</div>
            <div className="pf-h1">Schedule</div>
          </div>
          <button className="pf-iconbtn">{Ic.plus(20)}</button>
        </div>

        {/* week strip */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 18 }}>
          {week.map((d, i) => (
            <button key={i} onClick={() => setDay(i)} className={`day-pill ${i === day ? 'active' : ''} ${d.has ? 'has-dot' : ''}`} style={{ border: 0, padding: 0 }}>
              <span className="dn">{d.dn}</span>
              <span className="dd">{d.dd}</span>
            </button>
          ))}
        </div>

        {/* training plan card */}
        <div className="pf-card" style={{ marginBottom: 18, padding: 16, background: 'var(--ink)', color: 'var(--bg)', border: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.55, fontWeight: 600 }}>Push / Pull / Legs · Week 4</div>
              <div className="pf-h3" style={{ color: 'var(--bg)', marginTop: 4 }}>5 / 5 days planned</div>
            </div>
            <button style={{ height: 34, padding: '0 14px', borderRadius: 17, background: 'var(--accent)', color: '#0B0C0F', border: 0, fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>Edit</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6, marginTop: 14 }}>
            {['Push', 'Pull', 'Legs', 'Upper', 'Lower'].map((d, i) => (
              <div key={i} style={{ background: i <= 2 ? 'var(--accent)' : 'rgba(255,255,255,0.08)', color: i <= 2 ? '#0B0C0F' : 'rgba(255,255,255,0.85)', borderRadius: 10, padding: '8px 6px', textAlign: 'center', fontSize: 11, fontWeight: 600 }}>{d}</div>
            ))}
          </div>
        </div>

        {/* Today timeline */}
        <SectionHead title="Mon, May 11" action="Add event" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {events.map((e, i) => (
            <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'stretch' }}>
              <div style={{ width: 60, paddingTop: 14, flexShrink: 0 }}>
                <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 600 }}>{e.time}</div>
              </div>
              <div style={{ width: 28, position: 'relative', flexShrink: 0 }}>
                <div style={{ position: 'absolute', left: 13, top: 0, bottom: 0, width: 1, background: 'var(--hairline)' }}/>
                <div style={{ position: 'absolute', left: 9, top: 18, width: 10, height: 10, borderRadius: 5, background: e.accent ? 'var(--accent)' : 'var(--bg-elev)', border: e.accent ? 0 : '2px solid var(--hairline-2)' }}/>
              </div>
              <div className="pf-tile" style={{ flex: 1, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 12, padding: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: 11, background: e.accent ? 'var(--accent)' : 'var(--surface-2)', color: e.accent ? '#0B0C0F' : 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{e.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 11, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{e.kind}</span>
                    {e.pill && <span className="pf-pill" style={{ height: 18, fontSize: 9, padding: '0 6px' }}>{e.pill}</span>}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 15, marginTop: 1 }}>{e.title}</div>
                  <div className="pf-meta" style={{ marginTop: 2 }}>{e.sub}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ height: 30 }} />
      </div>
    </div>
  );
}

Object.assign(window, { ScheduleScreen });
