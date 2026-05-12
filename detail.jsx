// PeakForm — center "+" action sheet

function ActionSheet({ onClose, go }) {
  const rows = [
    { icon: Ic.vial(20), color: '#FF9E66', label: 'Add Medication', go: 'track' },
    { icon: Ic.cal(20), color: '#FF9E66', label: 'Add Schedule', go: 'track' },
    { icon: Ic.plus(20), color: '#FF9E66', label: 'Log Dose' },
    { icon: Ic.trendUp(20), color: 'var(--accent-strong)', label: 'Log Weight' },
    { icon: Ic.bodyOutline(20), color: '#FF9E66', label: 'Body Scan' },
    { icon: Ic.check2(20), color: '#2BB673', label: 'Daily Check-in' },
  ];
  return (
    <>
      <div className="sheet-backdrop" onClick={onClose}/>
      <div className="sheet">
        <div className="sheet-grab"/>
        <div style={{ background: 'var(--surface)', borderRadius: 18, padding: '4px 16px', boxShadow: 'var(--shadow-card)', border: '0.5px solid var(--hairline)' }}>
          {rows.map(r => (
            <button key={r.label} className="sheet-row" onClick={() => { onClose(); r.go && go(r.go); }}>
              <span className="ico" style={{ color: r.color }}>{r.icon}</span>
              <span className="lbl">{r.label}</span>
            </button>
          ))}
        </div>
        <div className="sheet-tiles">
          <button className="sheet-tile" onClick={onClose}>
            <span style={{ color: 'var(--ink)' }}>{Ic.sliders(24)}</span>
            <span className="lbl">Calculator</span>
          </button>
          <button className="sheet-tile" onClick={onClose}>
            <span style={{ color: 'var(--ink)' }}>{Ic.camera(24)}</span>
            <span className="lbl">Meal Scan</span>
          </button>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { ActionSheet });
