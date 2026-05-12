// PeakForm — Profile (matches Pep AI-style settings layout)

function ProfileScreen({ go, t, setTweak }) {
  return (
    <div className="pf-screen">
      <div className="pf-pad" style={{ paddingTop: 4 }}>
        <div className="pf-h1" style={{ marginBottom: 18 }}>Profile</div>

        {/* identity */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--surface)', border: '1.5px solid var(--accent-strong)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-2)' }}>{Ic.user(24)}</div>
          <div className="pf-h2" style={{ fontWeight: 700 }}>User</div>
        </div>

        {/* SETTINGS */}
        <div className="pf-section-title" style={{ marginBottom: 8 }}>Settings</div>
        <div className="settings-card" style={{ marginBottom: 22 }}>
          <SRow icon={Ic.user(18)} label="Edit Profile"/>
          <SRow icon={Ic.users(18)} label="Friends" sub="Set a username to start adding friends"/>
          <SRow icon={Ic.clip(18)} label="Personal Details"/>
          <SRow icon={Ic.doc(18)} label="Export Report" sub="Download PDF of your research data"/>
          <SRow icon={Ic.bell(18)} label="Notifications"/>
          <SRow icon={Ic.pulse(18)} label="Apple Health"/>
          <SRow icon={Ic.moon(18)} label="Appearance" right={
            <Seg2 left="Light" right="Dark" value={t.dark ? 'Dark' : 'Light'} onChange={v => setTweak('dark', v === 'Dark')}/>
          }/>
          <SRow icon={Ic.drop(18)} label="Theme" right={
            <span style={{ color: 'var(--ink-3)', fontSize: 14, display: 'flex', alignItems: 'center', gap: 4 }}>Classic {Ic.arrowR(12)}</span>
          }/>
          <SRow icon={<MobileIcon/>} label="Haptics" right={
            <Toggle value={t.haptics} onChange={v => setTweak('haptics', v)}/>
          }/>
          <SRow icon={Ic.sliders(18)} label="Units" right={
            <Seg2 left="Imperial" right="Metric" value={t.units} onChange={v => setTweak('units', v)}/>
          }/>
          <SRow icon={Ic.drop(18)} label="Dose Units" right={
            <span className="pf-pill" style={{ height: 30, fontSize: 14, fontWeight: 600 }}>mg {Ic.arrowR(12)}</span>
          }/>
          <SRow icon={Ic.globe(18)} label="Language" sub="English"/>
        </div>

        {/* LEGAL */}
        <div className="pf-section-title" style={{ marginBottom: 8 }}>Legal</div>
        <div className="settings-card" style={{ marginBottom: 22 }}>
          <SRow icon={Ic.doc(18)} label="Terms of Service"/>
          <SRow icon={Ic.shield(18)} label="Privacy Policy"/>
          <SRow icon={Ic.help(18)} label="About PeakForm"/>
        </div>

        {/* SUPPORT */}
        <div className="pf-section-title" style={{ marginBottom: 8 }}>Support</div>
        <div className="settings-card" style={{ marginBottom: 22 }}>
          <SRow icon={Ic.help(18)} label="Help & Support"/>
          <SRow icon={Ic.star(18)} label="Leave a Review"/>
          <SRow icon={Ic.mail(18)} label="Feedback"/>
        </div>

        {/* SUBSCRIPTION */}
        <div className="pf-section-title" style={{ marginBottom: 8 }}>Subscription</div>
        <div className="settings-card" style={{ marginBottom: 22 }}>
          <SRow icon={Ic.card(18)} label="Manage Subscription"/>
        </div>

        {/* FOLLOW US */}
        <div className="pf-section-title" style={{ marginBottom: 8 }}>Follow us</div>
        <div className="settings-card" style={{ marginBottom: 22 }}>
          <SRow icon={Ic.camera(18)} label="Instagram"/>
          <SRow icon={<TikTokIcon/>} label="TikTok"/>
        </div>

        {/* ACCOUNT */}
        <div className="pf-section-title" style={{ marginBottom: 8 }}>Account</div>
        <div className="settings-card" style={{ marginBottom: 22 }}>
          <SRow danger icon={Ic.logout(18)} label="Log Out"/>
          <SRow danger icon={Ic.trash(18)} label="Delete Account"/>
        </div>

        <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--ink-3)', marginBottom: 8, fontWeight: 600 }}>PeakForm</div>
        <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--ink-3)', marginBottom: 40 }}>For informational purposes only. Not medical advice.</div>
      </div>
    </div>
  );
}

function SRow({ icon, label, sub, right, danger }) {
  return (
    <button className={`settings-row ${danger ? 'danger' : ''}`}>
      <span className="ico">{icon}</span>
      <div style={{ flex: 1 }}>
        <div className="lbl">{label}</div>
        {sub && <div className="sub">{sub}</div>}
      </div>
      {right || Ic.arrowR(14)}
    </button>
  );
}

function Seg2({ left, right, value, onChange }) {
  return (
    <div className="seg" style={{ padding: 2 }}>
      {[left, right].map(v => (
        <button key={v} className={value === v ? 'active' : ''} onClick={(e) => { e.stopPropagation(); onChange(v); }} style={{ padding: '5px 14px', fontSize: 12 }}>{v}</button>
      ))}
    </div>
  );
}

function Toggle({ value, onChange }) {
  return (
    <button onClick={(e) => { e.stopPropagation(); onChange(!value); }} style={{ width: 44, height: 26, borderRadius: 999, background: value ? '#5A7CFF' : 'var(--hairline-2)', border: 0, position: 'relative', cursor: 'pointer', transition: 'background .15s' }}>
      <span style={{ position: 'absolute', top: 2, left: value ? 20 : 2, width: 22, height: 22, borderRadius: '50%', background: '#fff', transition: 'left .15s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}/>
    </button>
  );
}

function MobileIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/></svg>;
}
function TikTokIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18a4 4 0 11-4-4M9 4v10M9 4c1 2 3 4 6 4"/></svg>;
}

Object.assign(window, { ProfileScreen });
