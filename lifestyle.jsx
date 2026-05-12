// PeakForm — Peptide Library (15 compounds)

const PEPTIDES = [
  {
    id: 'semaglutide', name: 'Semaglutide', cat: 'GLP-1 · Metabolic',
    color: '#6B5BFF', tag: 'Weight management',
    halfLife: '~165 hrs', halfLifeDays: '~7 days',
    typicalDose: '0.25 – 2.4 mg', freq: 'Weekly subcutaneous',
    titration: [
      { week: 'Wk 1 – 4', dose: '0.25 mg' },
      { week: 'Wk 5 – 8', dose: '0.5 mg' },
      { week: 'Wk 9 – 12', dose: '1.0 mg' },
      { week: 'Wk 13 – 16', dose: '1.7 mg' },
      { week: 'Wk 17+', dose: '2.4 mg' },
    ],
    mechanism: 'GLP-1 receptor agonist. Slows gastric emptying, suppresses appetite, improves insulin sensitivity.',
    stacks: ['Tirzepatide alt.', 'BPC-157 (gut)', 'L-Carnitine'],
    schedC: 'Research use',
  },
  {
    id: 'tirzepatide', name: 'Tirzepatide', cat: 'GLP-1/GIP · Metabolic',
    color: '#8A6BFF', tag: 'Weight + glucose',
    halfLife: '~120 hrs', halfLifeDays: '~5 days',
    typicalDose: '2.5 – 15 mg', freq: 'Weekly subcutaneous',
    titration: [
      { week: 'Wk 1 – 4', dose: '2.5 mg' },
      { week: 'Wk 5 – 8', dose: '5 mg' },
      { week: 'Wk 9 – 12', dose: '7.5 mg' },
      { week: 'Wk 13 – 16', dose: '10 mg' },
      { week: 'Wk 17+', dose: '12.5 – 15 mg' },
    ],
    mechanism: 'Dual GLP-1 and GIP receptor agonist. Stronger appetite suppression than GLP-1 alone with metabolic upside.',
    stacks: ['BPC-157 (gut)', 'Retatrutide alt.', 'Daily steps'],
    schedC: 'Research use',
  },
  {
    id: 'bpc-157', name: 'BPC-157', cat: 'Healing · Recovery',
    color: '#2BB673', tag: 'Soft tissue repair',
    halfLife: '~4 hrs (sub-q)', halfLifeDays: '~4 hours',
    typicalDose: '250 – 500 mcg', freq: 'Daily, often split AM/PM',
    titration: [
      { week: 'Wk 1 – 4', dose: '250 mcg/day' },
      { week: 'Wk 5 – 8', dose: '500 mcg/day' },
      { week: 'Break', dose: '4 wks off' },
    ],
    mechanism: 'Stable gastric pentadecapeptide. Promotes angiogenesis, gut healing, tendon/ligament repair.',
    stacks: ['TB-500 (synergy)', 'GHK-Cu (skin)', 'Collagen'],
    schedC: 'Research use',
  },
  {
    id: 'tb-500', name: 'TB-500', cat: 'Healing · Recovery',
    color: '#27A05F', tag: 'Systemic recovery',
    halfLife: '~2 hrs', halfLifeDays: '~2 hours',
    typicalDose: '2 – 5 mg', freq: '2× weekly (loading), then weekly',
    titration: [
      { week: 'Wk 1 – 4 (load)', dose: '5 mg 2×/wk' },
      { week: 'Wk 5 – 8 (taper)', dose: '2.5 mg 2×/wk' },
      { week: 'Maintain', dose: '2 mg weekly' },
    ],
    mechanism: 'Thymosin Beta-4 fragment. Upregulates actin, supports cell migration and recovery.',
    stacks: ['BPC-157 (classic)', 'GH peptides'],
    schedC: 'Research use',
  },
  {
    id: 'cjc-1295', name: 'CJC-1295', cat: 'Growth Hormone',
    color: '#E84A8E', tag: 'GH secretagogue',
    halfLife: '~8 days (w/ DAC)', halfLifeDays: '~8 days',
    typicalDose: '1 – 2 mg', freq: 'Weekly (DAC) or daily (no DAC)',
    titration: [
      { week: 'Wk 1 – 2', dose: '1 mg weekly' },
      { week: 'Wk 3+', dose: '2 mg weekly' },
      { week: 'Cycle', dose: '12 wks on, 4 off' },
    ],
    mechanism: 'GHRH analog. Elevates GH and IGF-1. With DAC, pulses for a week+.',
    stacks: ['Ipamorelin (classic)', 'Sermorelin alt.'],
    schedC: 'Research use',
  },
  {
    id: 'ipamorelin', name: 'Ipamorelin', cat: 'Growth Hormone',
    color: '#FF6B3D', tag: 'Clean GH pulse',
    halfLife: '~2 hrs', halfLifeDays: '~2 hours',
    typicalDose: '200 – 300 mcg', freq: '1 – 3× daily',
    titration: [
      { week: 'Wk 1 – 4', dose: '200 mcg PM' },
      { week: 'Wk 5+', dose: '200 mcg 2×/day' },
    ],
    mechanism: 'Selective GHRP. Stimulates GH pulse without raising cortisol or prolactin.',
    stacks: ['CJC-1295 (classic)', 'MK-677 alt.'],
    schedC: 'Research use',
  },
  {
    id: 'sermorelin', name: 'Sermorelin', cat: 'Growth Hormone',
    color: '#FFA94D', tag: 'Mild GHRH',
    halfLife: '~10 min', halfLifeDays: '<1 hour',
    typicalDose: '100 – 500 mcg', freq: 'Nightly subcutaneous',
    titration: [
      { week: 'Wk 1 – 2', dose: '100 mcg PM' },
      { week: 'Wk 3 – 6', dose: '300 mcg PM' },
      { week: 'Wk 7+', dose: '500 mcg PM' },
    ],
    mechanism: 'GHRH (1-29). Mild GH boost preserving natural pulsatility.',
    stacks: ['Ipamorelin', 'Sleep stack'],
    schedC: 'Research use',
  },
  {
    id: 'mots-c', name: 'MOTS-c', cat: 'Mitochondrial',
    color: '#5A7CFF', tag: 'Metabolic peptide',
    halfLife: '~3 hrs', halfLifeDays: '~3 hours',
    typicalDose: '5 – 10 mg', freq: '2 – 3× weekly',
    titration: [
      { week: 'Wk 1 – 4', dose: '5 mg 2×/wk' },
      { week: 'Wk 5 – 12', dose: '10 mg 3×/wk' },
    ],
    mechanism: 'Mitochondrial-derived peptide. Activates AMPK; supports glucose and lipid metabolism.',
    stacks: ['NAD+', 'Zone 2 cardio'],
    schedC: 'Research use',
  },
  {
    id: 'epitalon', name: 'Epitalon', cat: 'Longevity',
    color: '#7ED3C1', tag: 'Telomerase support',
    halfLife: '~30 min', halfLifeDays: '<1 hour',
    typicalDose: '5 – 10 mg', freq: 'Daily, 10 – 20 day cycle',
    titration: [
      { week: 'Cycle', dose: '10 mg/day × 10 days' },
      { week: 'Pause', dose: '6 months off' },
      { week: 'Repeat', dose: '2× per year' },
    ],
    mechanism: 'Tetrapeptide (Ala-Glu-Asp-Gly). Studied for telomerase activation and pineal regulation.',
    stacks: ['MOTS-c', 'NAD+'],
    schedC: 'Research use',
  },
  {
    id: 'ghk-cu', name: 'GHK-Cu', cat: 'Skin · Healing',
    color: '#4FA8D8', tag: 'Copper peptide',
    halfLife: '~30 min', halfLifeDays: '<1 hour',
    typicalDose: '1 – 3 mg', freq: 'Daily (topical or sub-q)',
    titration: [
      { week: 'Wk 1 – 4', dose: '1 mg/day' },
      { week: 'Wk 5+', dose: '2 – 3 mg/day' },
    ],
    mechanism: 'Copper tripeptide. Stimulates collagen, hair follicles, anti-inflammatory signaling.',
    stacks: ['BPC-157', 'Topical skin routine'],
    schedC: 'Research use',
  },
  {
    id: 'pt-141', name: 'PT-141', cat: 'Sexual health',
    color: '#FF4D7A', tag: 'Libido',
    halfLife: '~2 hrs', halfLifeDays: '~2 hours',
    typicalDose: '0.5 – 2 mg', freq: 'As needed, 45 min pre-event',
    titration: [
      { week: 'First use', dose: '0.5 mg' },
      { week: 'Adjust', dose: '1 – 2 mg as tolerated' },
    ],
    mechanism: 'Melanocortin receptor agonist (MC3/MC4). Central nervous system pathway for arousal.',
    stacks: ['Standalone'],
    schedC: 'Research use',
  },
  {
    id: 'melanotan-2', name: 'Melanotan II', cat: 'Pigmentation',
    color: '#B8956A', tag: 'Tanning peptide',
    halfLife: '~33 hrs', halfLifeDays: '~1.4 days',
    typicalDose: '0.25 – 1 mg', freq: 'Daily during loading, taper to maintenance',
    titration: [
      { week: 'Load wk 1', dose: '0.25 mg/day' },
      { week: 'Load wk 2 – 3', dose: '0.5 – 1 mg/day' },
      { week: 'Maintain', dose: '1 mg 2×/wk' },
    ],
    mechanism: 'Non-selective melanocortin agonist. Drives melanin production via UV exposure.',
    stacks: ['Standalone'],
    schedC: 'Research use',
  },
  {
    id: 'aod-9604', name: 'AOD-9604', cat: 'Fat loss',
    color: '#E8C674', tag: 'GH fragment',
    halfLife: '~30 min', halfLifeDays: '<1 hour',
    typicalDose: '300 mcg', freq: 'Daily fasted',
    titration: [
      { week: 'Wk 1 – 12', dose: '300 mcg AM fasted' },
      { week: 'Break', dose: '4 wks off' },
    ],
    mechanism: 'GH(177-191) fragment. Mobilizes fat without affecting glucose.',
    stacks: ['Semaglutide', 'Fasted cardio'],
    schedC: 'Research use',
  },
  {
    id: 'retatrutide', name: 'Retatrutide', cat: 'GLP-1/GIP/GCG',
    color: '#9070FF', tag: 'Triple agonist',
    halfLife: '~6 days', halfLifeDays: '~6 days',
    typicalDose: '2 – 12 mg', freq: 'Weekly subcutaneous',
    titration: [
      { week: 'Wk 1 – 4', dose: '2 mg' },
      { week: 'Wk 5 – 8', dose: '4 mg' },
      { week: 'Wk 9 – 12', dose: '8 mg' },
      { week: 'Wk 13+', dose: '12 mg' },
    ],
    mechanism: 'Triple agonist (GLP-1, GIP, glucagon). Strongest weight reduction in trials to date.',
    stacks: ['Semaglutide alt.', 'Tirzepatide alt.'],
    schedC: 'Investigational',
  },
  {
    id: 'nad', name: 'NAD+', cat: 'Longevity · Energy',
    color: '#C9A961', tag: 'Cellular energy',
    halfLife: 'Hours (IV)', halfLifeDays: 'Hours',
    typicalDose: '100 – 500 mg', freq: 'IV/sub-q, 1 – 2×/week',
    titration: [
      { week: 'Loading', dose: '500 mg IV × 4' },
      { week: 'Maintain', dose: '100 – 250 mg weekly' },
    ],
    mechanism: 'Coenzyme essential for sirtuin and mitochondrial function. Declines with age.',
    stacks: ['MOTS-c', 'Epitalon'],
    schedC: 'Research use',
  },
];

const LIB_CATS = ['All', 'Metabolic', 'Healing', 'Growth Hormone', 'Longevity', 'Other'];

function LibraryScreen({ go }) {
  const [cat, setCat] = React.useState('All');
  const [open, setOpen] = React.useState(null);
  const [q, setQ] = React.useState('');

  const filtered = PEPTIDES.filter(p => {
    const matchCat = cat === 'All'
      || (cat === 'Metabolic' && p.cat.includes('GLP-1'))
      || (cat === 'Healing' && p.cat.includes('Healing'))
      || (cat === 'Growth Hormone' && p.cat.includes('Growth'))
      || (cat === 'Longevity' && (p.cat.includes('Longevity') || p.cat.includes('Mitochondrial')))
      || (cat === 'Other' && !p.cat.match(/GLP-1|Healing|Growth|Longevity|Mito/));
    const matchQ = !q || p.name.toLowerCase().includes(q.toLowerCase()) || p.tag.toLowerCase().includes(q.toLowerCase());
    return matchCat && matchQ;
  });

  if (open) return <PeptideDetail peptide={open} onClose={() => setOpen(null)}/>;

  return (
    <div className="pf-screen">
      <div className="pf-pad" style={{ paddingTop: 4 }}>
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <button className="pf-iconbtn" onClick={() => go('home')}>{Ic.arrowL(16)}</button>
          <div className="pf-pill">{PEPTIDES.length} compounds</div>
        </div>

        {/* Title */}
        <div style={{ marginBottom: 18 }}>
          <div className="pf-meta">Reference</div>
          <div className="pf-h1" style={{ fontWeight: 700 }}>Peptide Library</div>
          <div className="pf-body" style={{ marginTop: 6, maxWidth: 320 }}>Half-lives, dosing protocols and titration schedules.</div>
        </div>

        {/* Search */}
        <div style={{ position: 'relative', marginBottom: 14 }}>
          <span style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-3)' }}>{Ic.search(16)}</span>
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search peptides…"
            style={{
              width: '100%', height: 44, paddingLeft: 42, paddingRight: 16,
              borderRadius: 14, border: '0.5px solid var(--hairline-2)',
              background: 'var(--surface)', color: 'var(--ink)',
              fontFamily: 'inherit', fontSize: 14, outline: 'none',
            }}
          />
        </div>

        {/* Category chips */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 18, overflowX: 'auto', paddingBottom: 4, marginLeft: -20, paddingLeft: 20, marginRight: -20, paddingRight: 20, scrollbarWidth: 'none' }}>
          {LIB_CATS.map(c => (
            <button key={c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)} style={{ flexShrink: 0 }}>{c}</button>
          ))}
        </div>

        {/* List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map(p => (
            <PeptideRow key={p.id} p={p} onOpen={() => setOpen(p)}/>
          ))}
          {filtered.length === 0 && (
            <div className="pf-meta" style={{ textAlign: 'center', padding: '40px 0' }}>No compounds match.</div>
          )}
        </div>

        <div style={{ marginTop: 24, padding: '16px 18px', borderRadius: 16, background: 'var(--surface-2)', border: '0.5px solid var(--hairline)', fontSize: 12, lineHeight: 1.5, color: 'var(--ink-3)' }}>
          <div style={{ fontWeight: 700, color: 'var(--ink-2)', marginBottom: 4 }}>For informational purposes only.</div>
          Not medical advice. Compounds shown are research-grade and not FDA-approved for the uses described.
        </div>
      </div>
    </div>
  );
}

function PeptideRow({ p, onOpen }) {
  return (
    <button onClick={onOpen} style={{
      appearance: 'none', border: '0.5px solid var(--hairline)', cursor: 'pointer',
      background: 'var(--surface)', boxShadow: 'var(--shadow-card)',
      borderRadius: 18, padding: 14, textAlign: 'left',
      display: 'flex', alignItems: 'center', gap: 14, width: '100%',
    }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: p.color, color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 700, fontSize: 16, flexShrink: 0, fontFamily: 'inherit' }}>
        {p.name.match(/[A-Z]/g)?.slice(0,2).join('') || p.name.slice(0,2)}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
          <div className="pf-h3" style={{ fontSize: 16 }}>{p.name}</div>
        </div>
        <div className="pf-meta" style={{ fontSize: 12 }}>{p.tag} · t½ {p.halfLifeDays}</div>
      </div>
      <span style={{ color: 'var(--ink-4)' }}>{Ic.arrowR(16)}</span>
    </button>
  );
}

function PeptideDetail({ peptide: p, onClose }) {
  return (
    <div className="pf-screen">
      <div className="pf-pad" style={{ paddingTop: 4 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <button className="pf-iconbtn" onClick={onClose}>{Ic.arrowL(16)}</button>
          <button className="pf-iconbtn">{Ic.heart ? Ic.heart(16) : Ic.plus(16)}</button>
        </div>

        {/* Hero */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: p.color, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 22 }}>
            {p.name.match(/[A-Z]/g)?.slice(0,2).join('') || p.name.slice(0,2)}
          </div>
          <div style={{ flex: 1 }}>
            <div className="pf-meta" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: 2 }}>{p.cat}</div>
            <div className="pf-h1" style={{ fontSize: 26, fontWeight: 700 }}>{p.name}</div>
          </div>
        </div>

        {/* Quick facts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
          <FactTile label="Half-life" value={p.halfLifeDays} hint={p.halfLife}/>
          <FactTile label="Frequency" value={p.freq.split(' ').slice(0, 2).join(' ')} hint={p.freq}/>
          <FactTile label="Typical dose" value={p.typicalDose}/>
          <FactTile label="Status" value={p.schedC}/>
        </div>

        {/* Titration */}
        <div className="pf-section-title" style={{ marginBottom: 10 }}>Titration schedule</div>
        <div className="pf-card" style={{ marginBottom: 20, padding: 0 }}>
          {p.titration.map((t, i) => (
            <div key={i} style={{
              padding: '14px 18px',
              borderBottom: i < p.titration.length - 1 ? '0.5px solid var(--hairline)' : '0',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{t.week}</div>
              </div>
              <div className="num" style={{ fontWeight: 700, fontSize: 15, color: p.color }}>{t.dose}</div>
            </div>
          ))}
        </div>

        {/* Mechanism */}
        <div className="pf-section-title" style={{ marginBottom: 10 }}>Mechanism</div>
        <div className="pf-card" style={{ marginBottom: 20 }}>
          <div className="pf-body">{p.mechanism}</div>
        </div>

        {/* Stacks */}
        <div className="pf-section-title" style={{ marginBottom: 10 }}>Common stacks</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
          {p.stacks.map(s => <span key={s} className="pf-pill">{s}</span>)}
        </div>

        {/* CTA */}
        <button className="pf-btn accent" style={{ width: '100%', marginBottom: 12 }}>
          {Ic.plus(16)} Add to my stack
        </button>
        <button className="pf-btn ghost" style={{ width: '100%' }} onClick={() => window.open('https://peakformsolutions.shop/', '_blank')}>
          Shop {p.name} {Ic.arrowR(14)}
        </button>

        <div style={{ marginTop: 20, padding: '14px 16px', borderRadius: 14, background: 'var(--surface-2)', fontSize: 11, lineHeight: 1.5, color: 'var(--ink-3)', border: '0.5px solid var(--hairline)' }}>
          Reference data only. Always consult a qualified clinician.
        </div>
      </div>
    </div>
  );
}

function FactTile({ label, value, hint }) {
  return (
    <div className="pf-tile" style={{ padding: 14 }}>
      <div className="pf-meta" style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: 6 }}>{label}</div>
      <div className="num" style={{ fontWeight: 700, fontSize: 16, color: 'var(--ink)', lineHeight: 1.15 }}>{value}</div>
      {hint && hint !== value && <div className="pf-meta" style={{ fontSize: 11, marginTop: 4 }}>{hint}</div>}
    </div>
  );
}

Object.assign(window, { LibraryScreen, PEPTIDES });
