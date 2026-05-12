// PeakForm — Shop (links to peakformsolutions.shop)

function ShopScreen({ go }) {
  const [cat, setCat] = React.useState('Recovery');
  const cats = ['All', 'Recovery', 'Performance', 'Longevity', 'Cognitive'];

  const products = [
    { name: 'BPC-157', sub: 'Recovery & repair', price: '$89', tag: 'Bestseller', color: '#C6F24E', cat: 'Recovery' },
    { name: 'TB-500', sub: 'Tissue repair', price: '$129', tag: 'New', color: '#FF6B3D', cat: 'Recovery' },
    { name: 'CJC-1295', sub: 'Growth hormone', price: '$149', tag: '', color: '#5A7CFF', cat: 'Performance' },
    { name: 'NAD+', sub: 'Cellular energy', price: '$199', tag: 'Popular', color: '#9F7CFF', cat: 'Longevity' },
  ];

  const openShop = () => window.open('https://peakformsolutions.shop/', '_blank');

  return (
    <div className="pf-screen">
      <div className="pf-pad" style={{ paddingTop: 4 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 18 }}>
          <div>
            <div className="pf-meta">Curated by PeakForm</div>
            <div className="pf-h1">Shop</div>
          </div>
          <button className="pf-iconbtn">{Ic.bag(18)}</button>
        </div>

        {/* Hero promo */}
        <div className="pf-card" style={{ marginBottom: 18, padding: 0, overflow: 'hidden', cursor: 'pointer' }} onClick={openShop}>
          <div style={{ background: 'linear-gradient(135deg, #0B0C0F 0%, #1F2530 100%)', color: '#F4F5F7', padding: '24px 20px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: -40, top: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(198,242,78,0.4), transparent 70%)', filter: 'blur(10px)' }}/>
            <div style={{ position: 'relative' }}>
              <span className="pf-pill accent" style={{ marginBottom: 14 }}>Member · 15% off</span>
              <div className="display" style={{ fontSize: 34, lineHeight: 1.05, marginTop: 12, color: '#F4F5F7' }}>Peakform<br/>Solutions</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 8, marginBottom: 18, maxWidth: 240 }}>Premium peptides paired to your training goal. Free shipping over $150.</div>
              <button className="pf-btn accent" style={{ height: 44 }}>Visit peakformsolutions.shop {Ic.arrowR(14)}</button>
            </div>
          </div>
        </div>

        {/* Category chips */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 18, scrollbarWidth: 'none', paddingBottom: 4 }}>
          {cats.map(c => (
            <button key={c} className={`chip ${c === cat ? 'active' : ''}`} onClick={() => setCat(c)} style={{ flexShrink: 0, border: c === cat ? 0 : undefined }}>{c}</button>
          ))}
        </div>

        {/* Recommended for you */}
        <SectionHead title="Recommended for you" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 22 }}>
          {products.map(p => (
            <div key={p.name} className="shop-card" onClick={openShop} style={{ cursor: 'pointer' }}>
              <div className="img" style={{ background: `linear-gradient(135deg, ${p.color}33 0%, ${p.color}11 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <div style={{ width: 70, height: 90, borderRadius: 10, background: `linear-gradient(180deg, ${p.color}, ${p.color}aa)`, boxShadow: `0 10px 30px ${p.color}44` }}/>
                {p.tag && <span style={{ position: 'absolute', top: 10, left: 10, padding: '4px 8px', fontSize: 10, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', background: 'rgba(255,255,255,0.9)', color: '#0B0C0F', borderRadius: 999 }}>{p.tag}</span>}
              </div>
              <div style={{ padding: 12 }}>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{p.cat}</div>
                <div style={{ fontWeight: 600, fontSize: 15, marginTop: 2 }}>{p.name}</div>
                <div className="pf-meta" style={{ marginTop: 2 }}>{p.sub}</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
                  <span className="mono" style={{ fontWeight: 600, fontSize: 14 }}>{p.price}</span>
                  <button style={{ width: 30, height: 30, borderRadius: 10, background: 'var(--ink)', color: 'var(--bg)', border: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>{Ic.plus(16)}</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stack bundle */}
        <SectionHead title="Bundles" />
        <div className="pf-card" style={{ marginBottom: 18, padding: 16, cursor: 'pointer' }} onClick={openShop}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ display: 'flex', flexShrink: 0 }}>
              {['#C6F24E','#5A7CFF','#FF6B3D'].map((c,i) => (
                <div key={i} style={{ width: 44, height: 60, borderRadius: 8, background: `linear-gradient(180deg, ${c}, ${c}aa)`, marginLeft: i === 0 ? 0 : -14, boxShadow: '0 4px 12px rgba(0,0,0,0.15)', border: '2px solid var(--bg-elev)' }}/>
              ))}
            </div>
            <div style={{ flex: 1 }}>
              <div className="pf-section-title">Recovery stack</div>
              <div style={{ fontWeight: 600, fontSize: 15, marginTop: 2 }}>BPC-157 · TB-500 · NAD+</div>
              <div className="pf-meta" style={{ marginTop: 2 }}>Save $48 · billed monthly</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="mono" style={{ fontWeight: 600, fontSize: 16 }}>$369</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', textDecoration: 'line-through' }}>$417</div>
            </div>
          </div>
        </div>

        <div style={{ height: 30 }} />
      </div>
    </div>
  );
}

Object.assign(window, { ShopScreen });
