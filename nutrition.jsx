// PeakForm — Next Shot Calculator (countdown + titration)

function NextShotScreen({ go }) {
  // Demo state: simulating Tirzepatide protocol day 19 of titration
  const protocol = {
    name: 'Tirzepatide',
    color: '#8A6BFF',
    initials: 'TZ',
    currentDose: '5 mg',
    nextDose: '5 mg',
    nextAt: new Date(Date.now() + 1000 * 60 * 60 * 28 + 1000 * 60 * 42), // 28h 42m from now
    halfLife: 120, // hours
    lastInjection: new Date(Date.now() - 1000 * 60 * 60 * 139), // 139h ago
    titration: [
      { dose: '2.5 mg', range: 'Wk 1 – 4', done: true },
      { dose: '5 mg',   range: 'Wk 5 – 8', done: false, current: true },
      { dose: '7.5 mg', range: 'Wk 9 – 12', done: false, upNext: true, daysUntil: 12 },
      { dose: '10 mg',  range: 'Wk 13 – 16', done: false },
      { dose: '12.5 mg', range: 'Wk 17+', done: false },
    ],
  };

  const [now, setNow] = React.useState(Date.now());
  React.useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // Countdown
  const ms = protocol.nextAt - now;
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSec / 86400);
  const hrs = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;

  // Decay calculation (exponential): level = e^(-t * ln2 / halfLife)
  const hoursSinceLast = (now - protocol.lastInjection) / (1000 * 60 * 60);
  const level = Math.exp(-hoursSinceLast * Math.LN2 / protocol.halfLife);
  const levelPct = Math.round(level * 100);

  return (
    <div className="pf-screen">
      <div className="pf-pad" style={{ paddingTop: 4 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <button className="pf-iconbtn" onClick={() => go('home')}>{Ic.arrowL(16)}</button>
          <button className="pf-iconbtn">{Ic.sliders ? Ic.sliders(16) : Ic.settings(16)}</button>
        </div>

        {/* Title */}
        <div style={{ marginBottom: 18 }}>
          <div className="pf-meta" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: 4, background: protocol.color }}/>
            {protocol.name} · {protocol.currentDose}
          </div>
          <div className="pf-h1" style={{ fontWeight: 700, marginTop: 4 }}>Next shot</div>
        </div>

        {/* Countdown hero */}
        <div className="pf-card" style={{ padding: 20, marginBottom: 14, background: 'linear-gradient(180deg, var(--surface) 0%, var(--surface-2) 100%)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 16 }}>
            <TimeBox v={days} l="Days"/>
            <TimeBox v={hrs} l="Hours"/>
            <TimeBox v={mins} l="Min"/>
            <TimeBox v={secs} l="Sec" muted/>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 14, borderTop: '0.5px solid var(--hairline)' }}>
            <div>
              <div className="pf-meta" style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Scheduled</div>
              <div style={{ fontWeight: 700, fontSize: 14, marginTop: 2 }}>{fmtWhen(protocol.nextAt)}</div>
            </div>
            <button className="pf-btn accent sm">{Ic.plus(14)} Log now</button>
          </div>
        </div>

        {/* Decay curve */}
        <div className="pf-card" style={{ padding: 18, marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
            <div className="pf-section-title">Plasma level</div>
            <div className="num" style={{ fontWeight: 700, fontSize: 14, color: protocol.color }}>{levelPct}%</div>
          </div>
          <div className="pf-meta" style={{ fontSize: 11, marginBottom: 14 }}>t½ {protocol.halfLife}h · {Math.round(hoursSinceLast)}h since last dose</div>
          <DecayCurve halfLife={protocol.halfLife} hoursSinceLast={hoursSinceLast} color={protocol.color} hoursUntilNext={(protocol.nextAt - now) / (1000*60*60)}/>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 10, color: 'var(--ink-3)' }}>
            <span>Last dose</span>
            <span>Now</span>
            <span>Next dose</span>
          </div>
        </div>

        {/* Titration alert */}
        <div className="coach-card" style={{ marginBottom: 14 }}>
          <div className="coach-mark"/>
          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--accent-strong)', color: '#0B0C0F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.trendUp ? Ic.trendUp(14) : Ic.arrowR(14)}</div>
              <span style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.7 }}>Titration alert</span>
            </div>
            <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.3, marginBottom: 8 }}>
              Increase to <span style={{ color: 'var(--accent-strong)' }}>7.5 mg</span> in 12 days
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.5, color: 'rgba(255,255,255,0.65)', marginBottom: 14 }}>
              You'll have completed 4 weeks at 5 mg. PeakForm will auto-update your dose for the next injection unless you defer.
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="pf-btn sm" style={{ background: 'var(--accent-strong)', color: '#0B0C0F' }}>Confirm</button>
              <button className="pf-btn sm" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}>Defer 1 week</button>
            </div>
          </div>
        </div>

        {/* Titration ladder */}
        <div className="pf-section-title" style={{ marginBottom: 10 }}>Titration ladder</div>
        <div className="pf-card" style={{ padding: 0, marginBottom: 14 }}>
          {protocol.titration.map((step, i) => (
            <div key={i} style={{
              padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14,
              borderBottom: i < protocol.titration.length - 1 ? '0.5px solid var(--hairline)' : '0',
              opacity: step.done ? 0.5 : 1,
              background: step.current ? 'var(--accent-tint)' : 'transparent',
            }}>
              <div style={{
                width: 26, height: 26, borderRadius: 13,
                border: step.current || step.upNext ? `2px solid ${protocol.color}` : '0',
                background: step.done ? protocol.color : 'transparent',
                color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                {step.done && Ic.check(14)}
                {step.current && <span style={{ width: 8, height: 8, borderRadius: 4, background: protocol.color }}/>}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{step.dose}{step.current && <span className="pf-pill accent" style={{ marginLeft: 8, height: 18, fontSize: 10 }}>Current</span>}</div>
                <div className="pf-meta" style={{ fontSize: 11, marginTop: 2 }}>{step.range}{step.upNext && ` · in ${step.daysUntil} days`}</div>
              </div>
              {step.upNext && <span className="pf-pill" style={{ background: 'var(--accent-tint)', color: 'var(--accent-strong)', border: 0, fontWeight: 700, fontSize: 10, height: 22 }}>Up next</span>}
            </div>
          ))}
        </div>

        {/* Quick adjust */}
        <div className="pf-section-title" style={{ marginBottom: 10 }}>Quick adjust</div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          <button className="pf-btn ghost sm" style={{ flex: 1 }}>Skip dose</button>
          <button className="pf-btn ghost sm" style={{ flex: 1 }}>Reschedule</button>
          <button className="pf-btn ghost sm" style={{ flex: 1 }}>Pause</button>
        </div>

        <div style={{ height: 40 }}/>
      </div>
    </div>
  );
}

function TimeBox({ v, l, muted }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div className="num" style={{
        fontSize: 38, fontWeight: 600, lineHeight: 1,
        color: muted ? 'var(--ink-3)' : 'var(--ink)',
        letterSpacing: '-0.02em',
      }}>{String(v).padStart(2, '0')}</div>
      <div className="pf-meta" style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginTop: 6 }}>{l}</div>
    </div>
  );
}

function DecayCurve({ halfLife, hoursSinceLast, color, hoursUntilNext }) {
  const W = 320;
  const H = 90;
  const totalHours = hoursSinceLast + hoursUntilNext;
  // Sample 60 points across the timeline
  const pts = [];
  for (let i = 0; i <= 60; i++) {
    const t = (i / 60) * totalHours;
    const v = Math.exp(-t * Math.LN2 / halfLife);
    const x = (i / 60) * W;
    const y = H - v * H * 0.92 - 4;
    pts.push([x, y]);
  }
  const path = pts.map(([x,y], i) => (i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`)).join(' ');
  const fillPath = path + ` L ${W} ${H} L 0 ${H} Z`;
  const nowX = (hoursSinceLast / totalHours) * W;
  const nowV = Math.exp(-hoursSinceLast * Math.LN2 / halfLife);
  const nowY = H - nowV * H * 0.92 - 4;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: H, display: 'block' }}>
      <defs>
        <linearGradient id="decayfill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={fillPath} fill="url(#decayfill)"/>
      <path d={path} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Now marker */}
      <line x1={nowX} x2={nowX} y1="0" y2={H} stroke="var(--ink-4)" strokeWidth="1" strokeDasharray="2 3"/>
      <circle cx={nowX} cy={nowY} r="5" fill={color} stroke="var(--bg-elev)" strokeWidth="2"/>
    </svg>
  );
}

function fmtWhen(d) {
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const mo = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  let h = d.getHours();
  const m = d.getMinutes();
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${days[d.getDay()]}, ${mo[d.getMonth()]} ${d.getDate()} · ${h}:${String(m).padStart(2,'0')} ${ap}`;
}

Object.assign(window, { NextShotScreen });
