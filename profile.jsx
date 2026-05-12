// PeakForm — Onboarding

function OnboardingScreen({ onDone }) {
  const [step, setStep] = React.useState(0);
  const steps = [
    {
      eyebrow: 'PEAKFORM',
      title: 'Train smarter, recover better.',
      body: 'A complete fitness OS — workouts, nutrition, recovery and an AI coach in one quiet, intentional app.',
      bgFigure: 'rings',
    },
    {
      eyebrow: 'STEP 01',
      title: 'What\'s your primary goal?',
      kind: 'goals',
    },
    {
      eyebrow: 'STEP 02',
      title: 'How often do you train per week?',
      kind: 'frequency',
    },
    {
      eyebrow: 'READY',
      title: 'Your first plan is ready.',
      body: 'A 5-day split tuned to your goal. Edit anytime from the schedule.',
      bgFigure: 'check',
    },
  ];

  const s = steps[step];

  const [goal, setGoal] = React.useState('Build muscle');
  const [freq, setFreq] = React.useState(4);

  return (
    <div className="ob-wrap">
      <div className="ob-art">
        {s.bgFigure === 'rings' && (
          <div style={{ position: 'relative', width: 280, height: 280 }}>
            <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(255,255,255,0.1)', borderRadius: '50%' }}/>
            <div style={{ position: 'absolute', inset: 30, border: '1px solid rgba(255,255,255,0.14)', borderRadius: '50%' }}/>
            <div style={{ position: 'absolute', inset: 60, border: '1px solid rgba(255,255,255,0.18)', borderRadius: '50%' }}/>
            <svg width="280" height="280" viewBox="0 0 280 280" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
              <circle cx="140" cy="140" r="110" stroke="var(--accent)" strokeWidth="14" fill="none" strokeLinecap="round" strokeDasharray="691" strokeDashoffset="180"/>
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--accent)', color: '#0B0C0F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {Ic.dumbbell(34)}
              </div>
            </div>
          </div>
        )}
        {s.kind === 'goals' && (
          <div style={{ width: '100%', padding: '0 28px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { k: 'Lose fat', i: Ic.flame(22) },
              { k: 'Build muscle', i: Ic.dumbbell(22) },
              { k: 'Stay active', i: Ic.steps(22) },
              { k: 'Run / endurance', i: Ic.heart(22) },
              { k: 'Improve sleep', i: Ic.moon(22) },
              { k: 'Eat smarter', i: Ic.apple(22) },
            ].map(o => (
              <button key={o.k} onClick={() => setGoal(o.k)} style={{
                appearance: 'none', border: 0, cursor: 'pointer',
                aspectRatio: '1.1', borderRadius: 18,
                background: goal === o.k ? 'var(--accent)' : 'rgba(255,255,255,0.06)',
                color: goal === o.k ? '#0B0C0F' : '#F4F5F7',
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                padding: 16, textAlign: 'left',
                outline: goal === o.k ? 'none' : '0.5px solid rgba(255,255,255,0.12)',
                transition: 'all .2s ease',
              }}>
                {o.i}
                <div style={{ fontWeight: 600, fontSize: 14 }}>{o.k}</div>
              </button>
            ))}
          </div>
        )}
        {s.kind === 'frequency' && (
          <div style={{ padding: '0 24px', width: '100%' }}>
            <div className="display" style={{ fontSize: 110, textAlign: 'center', color: '#F4F5F7', lineHeight: 1 }}>{freq}<span style={{ fontSize: 26, color: 'rgba(255,255,255,0.5)' }}>x</span></div>
            <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.55)', marginTop: 8, fontSize: 13 }}>per week</div>
            <input type="range" min="2" max="7" value={freq} onChange={e => setFreq(+e.target.value)} style={{ width: '100%', marginTop: 28, accentColor: 'var(--accent)' }}/>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, color: 'rgba(255,255,255,0.45)', fontSize: 11 }}>
              {[2,3,4,5,6,7].map(n => <span key={n}>{n}</span>)}
            </div>
          </div>
        )}
        {s.bgFigure === 'check' && (
          <div style={{ width: 160, height: 160, borderRadius: '50%', background: 'var(--accent)', color: '#0B0C0F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="62" height="62" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 6"/></svg>
          </div>
        )}
      </div>

      <div className="ob-text">
        <div className="pf-section-title" style={{ marginBottom: 8 }}>{s.eyebrow}</div>
        <div className="pf-h1" style={{ marginBottom: 8 }}>{s.title}</div>
        {s.body && <div className="pf-body" style={{ marginBottom: 18 }}>{s.body}</div>}

        <div style={{ display: 'flex', gap: 6, marginTop: 18, marginBottom: 18 }}>
          {steps.map((_, i) => (
            <div key={i} style={{
              height: 4, flex: i === step ? 2 : 1, borderRadius: 999,
              background: i <= step ? 'var(--ink)' : 'var(--hairline-2)', transition: 'all .25s'
            }}/>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          {step > 0 && (
            <button className="pf-btn ghost" onClick={() => setStep(s => s - 1)} style={{ width: 52, padding: 0 }}>
              {Ic.arrowL(18)}
            </button>
          )}
          <button className="pf-btn accent" style={{ flex: 1 }} onClick={() => step === steps.length - 1 ? onDone() : setStep(s => s + 1)}>
            {step === steps.length - 1 ? 'Enter PeakForm' : 'Continue'} {Ic.arrowR(16)}
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { OnboardingScreen });
