// PeakForm — Nutrition (calorie/protein rings + quick log)

const MEAL_TIMES = ['Breakfast', 'Lunch', 'Snack', 'Dinner'];

const QUICK_FOODS = [
  { name: 'Greek yogurt', cal: 130, p: 18, c: 9,  f: 2,  emoji: '🥣' },
  { name: 'Chicken breast (6oz)', cal: 280, p: 53, c: 0,  f: 6,  emoji: '🍗' },
  { name: 'Whey shake', cal: 160, p: 30, c: 6,  f: 2,  emoji: '🥤' },
  { name: 'Salmon (5oz)', cal: 290, p: 35, c: 0,  f: 16, emoji: '🐟' },
  { name: 'Sweet potato', cal: 180, p: 4,  c: 41, f: 0,  emoji: '🍠' },
  { name: 'Eggs (3)', cal: 215, p: 18, c: 1,  f: 15, emoji: '🥚' },
  { name: 'Oatmeal + berries', cal: 290, p: 9,  c: 54, f: 5,  emoji: '🫐' },
  { name: 'Steak (8oz)', cal: 480, p: 58, c: 0,  f: 26, emoji: '🥩' },
];

const TODAYS_LOG = [
  { meal: 'Breakfast', time: '7:42 AM', items: [
    { name: 'Oatmeal + berries', cal: 290, p: 9 },
    { name: 'Whey shake', cal: 160, p: 30 },
  ]},
  { meal: 'Lunch', time: '12:30 PM', items: [
    { name: 'Chicken breast (6oz)', cal: 280, p: 53 },
    { name: 'Sweet potato', cal: 180, p: 4 },
  ]},
  { meal: 'Snack', time: '3:15 PM', items: [
    { name: 'Greek yogurt', cal: 130, p: 18 },
  ]},
];

function NutritionScreen({ go }) {
  const [tab, setTab] = React.useState('today');
  const [quickOpen, setQuickOpen] = React.useState(false);

  // Aggregate
  const totals = TODAYS_LOG.flatMap(m => m.items).reduce((acc, x) => ({
    cal: acc.cal + x.cal, p: acc.p + x.p,
  }), { cal: 0, p: 0 });

  const goals = { cal: 2400, p: 180, c: 240, f: 80 };
  const calPct = Math.min(totals.cal / goals.cal, 1);
  const pPct = Math.min(totals.p / goals.p, 1);

  return (
    <div className="pf-screen">
      <div className="pf-pad" style={{ paddingTop: 4 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <button className="pf-iconbtn" onClick={() => go('home')}>{Ic.arrowL(16)}</button>
          <button className="pf-iconbtn">{Ic.camera ? Ic.camera(16) : Ic.plus(16)}</button>
        </div>

        {/* Title */}
        <div style={{ marginBottom: 18 }}>
          <div className="pf-meta">Today · Mon May 11</div>
          <div className="pf-h1" style={{ fontWeight: 700 }}>Nutrition</div>
        </div>

        {/* Hero rings */}
        <div className="pf-card" style={{ padding: 20, marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            {/* Calorie ring */}
            <div style={{ position: 'relative', width: 150, height: 150, flexShrink: 0 }}>
              <DualRing size={150} stroke={11} outer={calPct} inner={pPct}/>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div className="num" style={{ fontFamily: "'Instrument Serif', serif", fontSize: 38, lineHeight: 1, fontWeight: 400 }}>{goals.cal - totals.cal}</div>
                <div className="pf-meta" style={{ marginTop: 4, fontSize: 11 }}>kcal left</div>
              </div>
            </div>

            {/* Side stats */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MacroStat label="Calories" value={totals.cal} goal={goals.cal} unit="kcal" color="var(--accent-strong)"/>
              <MacroStat label="Protein"  value={totals.p}   goal={goals.p}   unit="g"    color="#E84A8E"/>
              <MacroStat label="Carbs"    value={148}        goal={goals.c}   unit="g"    color="#5A7CFF"/>
              <MacroStat label="Fat"      value={42}         goal={goals.f}   unit="g"    color="#E8C674"/>
            </div>
          </div>
        </div>

        {/* GLP-1 context */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', background: 'var(--accent-tint)', borderRadius: 14, marginBottom: 18, border: '0.5px solid var(--hairline)' }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--accent-strong)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{Ic.sparkle(14)}</div>
          <div style={{ flex: 1, fontSize: 12, lineHeight: 1.4 }}>
            <div style={{ fontWeight: 700, color: 'var(--ink)', marginBottom: 1 }}>GLP-1 active</div>
            <span style={{ color: 'var(--ink-2)' }}>Aim for 1g protein per lb. You're 32g short.</span>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div className="seg">
            <button className={tab === 'today' ? 'active' : ''} onClick={() => setTab('today')}>Today</button>
            <button className={tab === 'week' ? 'active' : ''} onClick={() => setTab('week')}>Week</button>
          </div>
          <button className="pf-btn sm accent" onClick={() => setQuickOpen(true)}>{Ic.plus(14)} Log food</button>
        </div>

        {tab === 'today' && <>
          {TODAYS_LOG.map((m, i) => (
            <MealCard key={i} meal={m}/>
          ))}
          <button onClick={() => setQuickOpen(true)} className="pf-card" style={{
            width: '100%', padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            color: 'var(--ink-3)', cursor: 'pointer', border: '1.5px dashed var(--hairline-2)', background: 'transparent',
            marginTop: 4, marginBottom: 20, fontWeight: 600,
          }}>
            {Ic.plus(16)} Add Dinner
          </button>
        </>}

        {tab === 'week' && <WeekChart/>}

        <div style={{ height: 40 }}/>
      </div>

      {quickOpen && <QuickLogSheet onClose={() => setQuickOpen(false)}/>}
    </div>
  );
}

function DualRing({ size, stroke, outer, inner }) {
  const cx = size / 2, cy = size / 2;
  const r1 = (size - stroke) / 2;
  const r2 = r1 - stroke - 4;
  const c1 = 2 * Math.PI * r1;
  const c2 = 2 * Math.PI * r2;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={cx} cy={cy} r={r1} fill="none" stroke="var(--hairline-2)" strokeWidth={stroke}/>
      <circle cx={cx} cy={cy} r={r1} fill="none" stroke="var(--accent-strong)" strokeWidth={stroke} strokeLinecap="round"
              strokeDasharray={c1} strokeDashoffset={c1 - c1 * outer} style={{ transition: 'stroke-dashoffset 0.8s' }}/>
      <circle cx={cx} cy={cy} r={r2} fill="none" stroke="var(--hairline-2)" strokeWidth={stroke - 2}/>
      <circle cx={cx} cy={cy} r={r2} fill="none" stroke="#E84A8E" strokeWidth={stroke - 2} strokeLinecap="round"
              strokeDasharray={c2} strokeDashoffset={c2 - c2 * inner} style={{ transition: 'stroke-dashoffset 0.8s' }}/>
    </svg>
  );
}

function MacroStat({ label, value, goal, unit, color }) {
  const pct = Math.min(value / goal, 1);
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
        <span className="num" style={{ fontSize: 12, color: 'var(--ink-2)', fontWeight: 600 }}>
          <span style={{ color: 'var(--ink)', fontWeight: 700 }}>{value}</span> / {goal}{unit}
        </span>
      </div>
      <div style={{ height: 4, background: 'var(--hairline)', borderRadius: 999, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct*100}%`, background: color, borderRadius: 999, transition: 'width 0.6s' }}/>
      </div>
    </div>
  );
}

function MealCard({ meal }) {
  const sum = meal.items.reduce((a, x) => ({ cal: a.cal + x.cal, p: a.p + x.p }), { cal: 0, p: 0 });
  return (
    <div className="pf-card" style={{ marginBottom: 10, padding: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: '0.5px solid var(--hairline)' }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14 }}>{meal.meal}</div>
          <div className="pf-meta" style={{ fontSize: 11, marginTop: 2 }}>{meal.time}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="num" style={{ fontWeight: 700, fontSize: 14 }}>{sum.cal} <span style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 500 }}>kcal</span></div>
          <div className="pf-meta" style={{ fontSize: 11, marginTop: 2 }}>{sum.p}g protein</div>
        </div>
      </div>
      {meal.items.map((it, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', borderBottom: i < meal.items.length - 1 ? '0.5px solid var(--hairline)' : '0' }}>
          <div style={{ fontSize: 13 }}>{it.name}</div>
          <div className="pf-meta num" style={{ fontSize: 12 }}>{it.cal} kcal · {it.p}P</div>
        </div>
      ))}
    </div>
  );
}

function QuickLogSheet({ onClose }) {
  const [q, setQ] = React.useState('');
  const filtered = QUICK_FOODS.filter(f => f.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="sheet-backdrop" onClick={onClose}/>
      <div className="sheet" style={{ zIndex: 31 }}>
        <div className="sheet-grab"/>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div className="pf-h2">Log food</div>
          <button className="pf-iconbtn" onClick={onClose} style={{ width: 32, height: 32 }}>{Ic.close(14)}</button>
        </div>

        {/* AI options */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 18 }}>
          <QuickAction icon={Ic.camera ? Ic.camera(18) : Ic.plus(18)} label="Scan meal"/>
          <QuickAction icon={Ic.sparkle(18)} label="AI estimate"/>
          <QuickAction icon={Ic.search ? Ic.search(18) : Ic.plus(18)} label="Barcode"/>
        </div>

        {/* Search */}
        <div style={{ position: 'relative', marginBottom: 14 }}>
          <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-3)' }}>{Ic.search ? Ic.search(15) : Ic.plus(15)}</span>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search foods…" style={{
            width: '100%', height: 42, paddingLeft: 38, paddingRight: 14, borderRadius: 12,
            border: '0.5px solid var(--hairline-2)', background: 'var(--surface)', color: 'var(--ink)',
            fontFamily: 'inherit', fontSize: 14, outline: 'none',
          }}/>
        </div>

        <div className="pf-section-title" style={{ marginBottom: 10 }}>Quick add</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {filtered.map((f, i) => (
            <button key={i} style={{
              appearance: 'none', border: '0.5px solid var(--hairline)', background: 'var(--surface)',
              borderRadius: 12, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 12,
              cursor: 'pointer', textAlign: 'left',
            }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{f.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{f.name}</div>
                <div className="pf-meta num" style={{ fontSize: 11, marginTop: 1 }}>{f.cal} kcal · {f.p}P · {f.c}C · {f.f}F</div>
              </div>
              <span style={{ color: 'var(--accent-strong)' }}>{Ic.plus(18)}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

function QuickAction({ icon, label }) {
  return (
    <button style={{
      appearance: 'none', border: '0.5px solid var(--hairline)', background: 'var(--surface)',
      borderRadius: 14, padding: '14px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
      cursor: 'pointer',
    }}>
      <span style={{ color: 'var(--accent-strong)' }}>{icon}</span>
      <span style={{ fontSize: 11, fontWeight: 600 }}>{label}</span>
    </button>
  );
}

function WeekChart() {
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const vals = [2100, 2380, 1950, 2240, 2410, 2620, 920]; // 920 = today (partial)
  const goal = 2400;
  const max = 2800;
  return (
    <>
      <div className="pf-card" style={{ padding: 18, marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 }}>
          <div>
            <div className="pf-meta" style={{ fontSize: 11 }}>This week avg</div>
            <div className="num" style={{ fontSize: 26, fontWeight: 700, marginTop: 2 }}>2,089 <span style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 500 }}>kcal/day</span></div>
          </div>
          <span className="pf-pill" style={{ background: 'rgba(43,182,115,0.12)', color: '#2BB673', border: 0, fontWeight: 700 }}>−311 / day</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 120 }}>
          {vals.map((v, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: 100, position: 'relative' }}>
                <div style={{
                  width: '100%', height: `${(v/max)*100}%`,
                  background: i === 6 ? 'var(--accent-strong)' : 'var(--hairline-2)',
                  borderRadius: '6px 6px 4px 4px',
                }}/>
                <div style={{ position: 'absolute', top: `${100 - (goal/max)*100}%`, left: 0, right: 0, borderTop: '1px dashed var(--ink-4)' }}/>
              </div>
              <span style={{ fontSize: 10, color: i === 6 ? 'var(--ink)' : 'var(--ink-3)', fontWeight: i === 6 ? 700 : 500 }}>{days[i]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pf-card" style={{ padding: 16, marginBottom: 14 }}>
        <div className="pf-section-title" style={{ marginBottom: 10 }}>Protein streak</div>
        <div style={{ display: 'flex', gap: 6 }}>
          {[1,1,1,0,1,1,0].map((hit, i) => (
            <div key={i} style={{ flex: 1, aspectRatio: '1', borderRadius: 10, background: hit ? '#E84A8E' : 'var(--hairline-2)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {hit ? Ic.check(14) : null}
            </div>
          ))}
        </div>
        <div className="pf-meta" style={{ fontSize: 11, marginTop: 10 }}>Hit 180g protein on 5 of 7 days.</div>
      </div>
    </>
  );
}

Object.assign(window, { NutritionScreen });
