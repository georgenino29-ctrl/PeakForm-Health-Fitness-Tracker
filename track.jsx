// PeakForm — Stats / Analytics

function StatsScreen({ go }) {
  const [range, setRange] = React.useState('Week');
  const weightData = [177.2, 176.8, 176.4, 175.8, 175.4, 174.6, 174.2];
  const volumeData = [8200, 0, 9400, 10100, 0, 11800, 12840];
  const stepsData = [7200, 9400, 6800, 11200, 9800, 8400, 8420];

  return (
    <div className="pf-screen">
      <div className="pf-pad" style={{ paddingTop: 4 }}>
        <div style={{ marginBottom: 18 }}>
          <div className="pf-meta">Your trends</div>
          <div className="pf-h1">Progress</div>
        </div>

        <div className="seg" style={{ marginBottom: 18 }}>
          {['Week', 'Month', '3M', 'Year'].map(r => (
            <button key={r} className={r === range ? 'active' : ''} onClick={() => setRange(r)}>{r}</button>
          ))}
        </div>

        {/* Weight headline */}
        <div className="pf-card" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 4 }}>
            <div className="pf-section-title">Weight</div>
            <span className="pf-pill" style={{ background: 'rgba(43, 182, 115, 0.12)', color: 'var(--good)', border: 0 }}>−3.0 lb</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 12 }}>
            <span className="display" style={{ fontSize: 44, lineHeight: 1 }}>174.2</span>
            <span style={{ color: 'var(--ink-3)', fontSize: 14 }}>lb · today</span>
          </div>
          <LineChart data={weightData} height={120} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, color: 'var(--ink-3)' }}>
            {['M','T','W','T','F','S','S'].map((d,i) => <span key={i}>{d}</span>)}
          </div>
        </div>

        {/* Volume */}
        <div className="pf-card" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 4 }}>
            <div className="pf-section-title">Training volume</div>
            <span className="pf-pill" style={{ background: 'rgba(43, 182, 115, 0.12)', color: 'var(--good)', border: 0 }}>+9.2%</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 12 }}>
            <span className="display" style={{ fontSize: 44, lineHeight: 1 }}>52,340</span>
            <span style={{ color: 'var(--ink-3)', fontSize: 14 }}>lb this week</span>
          </div>
          <div className="bars">
            {volumeData.map((v,i) => (
              <div key={i} className={`b ${v === Math.max(...volumeData) ? 'hi' : ''}`} style={{ height: v ? `${(v / 13000) * 100}%` : '6px', opacity: v ? 1 : 0.5 }}/>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, color: 'var(--ink-3)' }}>
            {['M','T','W','T','F','S','S'].map((d,i) => <span key={i}>{d}</span>)}
          </div>
        </div>

        {/* Steps */}
        <div className="pf-card" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 4 }}>
            <div className="pf-section-title">Daily steps</div>
            <span className="pf-pill" style={{ background: 'var(--surface-2)' }}>avg 8,889</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 12 }}>
            <span className="display" style={{ fontSize: 36, lineHeight: 1 }}>62,220</span>
            <span style={{ color: 'var(--ink-3)', fontSize: 13 }}>steps · 7 days</span>
          </div>
          <Sparkline data={stepsData} width={300} height={56} />
        </div>

        {/* Body measurements grid */}
        <SectionHead title="Body" action="Edit" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          {[
            { label: 'Body fat', v: '17.4', u: '%', d: '−0.6' },
            { label: 'Muscle', v: '142.8', u: 'lb', d: '+0.4' },
            { label: 'Waist', v: '32.5', u: 'in', d: '−0.5' },
            { label: 'Chest', v: '42.0', u: 'in', d: '+0.2' },
          ].map(m => (
            <div key={m.label} className="pf-tile">
              <div className="pf-meta" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{m.label}</div>
              <div className="display" style={{ fontSize: 26, lineHeight: 1, marginTop: 6 }}>{m.v}<span style={{ fontSize: 12, color: 'var(--ink-3)', marginLeft: 3 }}>{m.u}</span></div>
              <div style={{ marginTop: 6, color: m.d.startsWith('+') ? 'var(--good)' : 'var(--good)', fontSize: 12, fontWeight: 500 }}>{m.d} {m.u}</div>
            </div>
          ))}
        </div>

        {/* Sleep + recovery */}
        <SectionHead title="Recovery" />
        <div className="pf-card" style={{ marginBottom: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Ring size={84} stroke={8} value={0.82} color="#9F7CFF" />
            <div style={{ flex: 1 }}>
              <div className="pf-meta">Avg sleep · last 7</div>
              <div className="display" style={{ fontSize: 30, lineHeight: 1, marginTop: 2 }}>7h 24m</div>
              <div className="pf-meta" style={{ marginTop: 4, color: 'var(--good)' }}>+22 min vs prev week</div>
            </div>
          </div>
          <div className="hr"/>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ink-3)' }}>
            <span>Deep <b style={{ color: 'var(--ink)', fontWeight: 600 }}>1h 48m</b></span>
            <span>REM <b style={{ color: 'var(--ink)', fontWeight: 600 }}>1h 32m</b></span>
            <span>HRV <b style={{ color: 'var(--ink)', fontWeight: 600 }}>68 ms</b></span>
          </div>
        </div>

        <div style={{ height: 30 }} />
      </div>
    </div>
  );
}

function LineChart({ data, height = 100 }) {
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const w = 320;
  const step = w / (data.length - 1);
  const points = data.map((v, i) => [i * step, height - ((v - min) / range) * (height - 20) - 10]);
  const d = points.map((p, i) => i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`).join(' ');
  const fill = `M0,${height} ${points.map(p => `L${p[0]},${p[1]}`).join(' ')} L${w},${height} Z`;
  return (
    <svg width="100%" height={height} viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none">
      <path d={fill} className="spark-fill"/>
      <path d={d} className="spark-line"/>
      {points.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={i === points.length - 1 ? 5 : 0} fill="var(--accent)" stroke="var(--bg)" strokeWidth="2" />
      ))}
    </svg>
  );
}

Object.assign(window, { StatsScreen });
