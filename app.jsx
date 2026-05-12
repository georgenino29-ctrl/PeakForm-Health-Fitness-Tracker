// PeakForm — app shell

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "dark": true,
  "accent": "#C9A961",
  "haptics": true,
  "units": "Imperial",
  "hasDose": true
}/*EDITMODE-END*/;

const ACCENTS = ['#C9A961', '#D4D4CE', '#B8956A', '#A88842', '#E8C674'];

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [screen, setScreen] = React.useState('home');
  const [sheet, setSheet] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', t.accent);
    document.documentElement.style.setProperty('--accent-strong', t.accent);
    document.documentElement.style.setProperty('--accent-tint', t.accent + '22');
  }, [t.accent]);

  const peptide = t.hasDose ? {
    lastDose: true,
    schedule: true,
    medications: [{ name: 'BPC-157', dose: '250 mcg', freq: 'Daily', color: '#6B5BFF' }],
  } : { medications: [] };

  const go = (s) => { setSheet(false); setScreen(s); };

  return (
    <IOSDevice width={402} height={874} dark={t.dark} title="PeakForm">
      <div className={`app ${t.dark ? 'dark' : ''} density-regular cards-elev`} data-screen-label={`PeakForm · ${screen}`}>
        {/* Brand header — Home only */}
        {screen === 'home' && (
          <div className="pf-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M5 17 L12 4 L19 17 L15 17 L12 11 L9 17 Z" fill="var(--accent-strong)"/></svg>
                <span style={{ fontWeight: 800, fontSize: 22, letterSpacing: '-0.02em' }}>Peak<span style={{ color: 'var(--accent-strong)' }}>Form</span></span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--ink-2)' }}>
                <span style={{ color: '#E84A8E' }}>{Ic.flame(16)}</span>
                <span style={{ fontWeight: 700, fontSize: 15 }}>{t.hasDose ? 12 : 0}</span>
              </span>
              <button className="pf-iconbtn" style={{ width: 34, height: 34 }}>{Ic.cal(16)}</button>
              <button className="pf-iconbtn" style={{ width: 34, height: 34, background: 'linear-gradient(135deg, var(--accent-strong), #B57BFF)', color: '#fff', border: 0 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 11-3-6l3-2v6h-6"/></svg>
              </button>
            </div>
          </div>
        )}

        {/* Screen */}
        <div style={{ position: 'absolute', inset: screen === 'home' ? '54px 0 0 0' : '8px 0 0 0' }}>
          {screen === 'home' && <HomeScreen go={go} openSheet={() => setSheet(true)} peptide={peptide}/>}
          {screen === 'track' && <TrackScreen go={go} openSheet={() => setSheet(true)} peptide={peptide}/>}
          {screen === 'lifestyle' && <LifestyleScreen go={go} openSheet={() => setSheet(true)}/>}
          {screen === 'profile' && <ProfileScreen go={go} t={t} setTweak={setTweak}/>}
          {screen === 'shop' && <ShopScreen go={go}/>}
          {screen === 'library' && <LibraryScreen go={go}/>}
          {screen === 'nextshot' && <NextShotScreen go={go}/>}
          {screen === 'nutrition' && <NutritionScreen go={go}/>}
          {(screen === 'insights' || screen === 'workout') && (
            <div className="pf-screen"><div className="pf-pad" style={{ paddingTop: 20 }}>
              <button className="pf-iconbtn" onClick={() => go('home')} style={{ marginBottom: 18 }}>{Ic.arrowL(16)}</button>
              <div className="pf-h1" style={{ marginBottom: 12 }}>{screen === 'insights' ? 'AI Insights' : 'Workout Tracker'}</div>
              <div className="pf-meta">Coming soon.</div>
            </div></div>
          )}
        </div>

        {/* Tab bar — 5 tabs with center FAB */}
        <div className="pf-tabbar">
          <Tab label="Home" icon={Ic.home(22)} active={screen === 'home'} onClick={() => go('home')}/>
          <Tab label="Track" icon={Ic.pulse(22)} active={screen === 'track'} onClick={() => go('track')}/>
          <button className="pf-tab log" onClick={() => setSheet(s => !s)} aria-label="Add">
            {sheet ? Ic.close(22) : Ic.plus(22)}
          </button>
          <Tab label="Lifestyle" icon={Ic.dumbbell(22)} active={screen === 'lifestyle'} onClick={() => go('lifestyle')}/>
          <Tab label="Profile" icon={Ic.user(22)} active={screen === 'profile'} onClick={() => go('profile')}/>
        </div>

        {sheet && <ActionSheet onClose={() => setSheet(false)} go={go}/>}

        <TweaksPanel title="Tweaks">
          <TweakSection label="Appearance"/>
          <TweakToggle label="Dark mode" value={t.dark} onChange={v => setTweak('dark', v)}/>
          <TweakColor label="Accent" value={t.accent} options={ACCENTS} onChange={v => setTweak('accent', v)}/>
          <TweakSection label="Demo data"/>
          <TweakToggle label="Has logged dose" value={t.hasDose} onChange={v => setTweak('hasDose', v)}/>
          <TweakSection label="Jump to"/>
          <TweakButton label="Home" onClick={() => go('home')}/>
          <TweakButton label="Track" onClick={() => go('track')}/>
          <TweakButton label="Lifestyle" onClick={() => go('lifestyle')}/>
          <TweakButton label="Profile" onClick={() => go('profile')}/>
          <TweakButton label="Shop" onClick={() => go('shop')}/>
          <TweakButton label="Peptide Library" onClick={() => go('library')}/>
          <TweakButton label="Next Shot Calculator" onClick={() => go('nextshot')}/>
          <TweakButton label="Nutrition" onClick={() => go('nutrition')}/>
          <TweakButton label="Open action sheet" onClick={() => setSheet(true)}/>
        </TweaksPanel>
      </div>
    </IOSDevice>
  );
}

function Tab({ label, icon, active, onClick }) {
  return (
    <button className={`pf-tab ${active ? 'active' : ''}`} onClick={onClick} style={active ? { color: 'var(--accent-strong)' } : null}>
      {icon}<span>{label}</span>
    </button>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
