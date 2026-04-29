import { useState } from 'react'
import useWindowSize from '../hooks/useWindowSize'

const Y = '#FFCC00'
const B = '#10107A'

const products = [
  {
    tag: 'Best Seller', watt: '400', urdu: '400 واٹ', price: 2999, unit_price: 2999,
    features: [
      { en: '70% Energy Saving', ur: '70% بجلی کی بچت' },
      { en: 'Long Wire',         ur: 'لمبی تار' },
      { en: 'Heavy Weight',      ur: 'بھاری وزن' },
      { en: 'Non-Stick Soleplate', ur: 'نان اسٹک تلہ' },
      { en: 'Normal Iron Performance', ur: 'عام آئرن جیسی کارکردگی' },
    ],
  },
  {
    tag: 'Heavy Duty', watt: '1000', urdu: '1000 واٹ', price: 3200, unit_price: 3200,
    features: [
      { en: '1000W High Power',    ur: '1000 واٹ' },
      { en: 'Long Wire',           ur: 'لمبی تار' },
      { en: 'Heavy Weight',        ur: 'بھاری وزن' },
      { en: 'Non-Stick Soleplate', ur: 'نان اسٹک تلہ' },
    ],
    hasVariant: true,
  },
]

function OrderBtn() {
  return (
    <a href="#order"
       style={{display:'block',textAlign:'center',fontFamily:'Outfit',fontWeight:700,fontSize:'0.88rem',background:B,color:'#fff',padding:'14px',textDecoration:'none',transition:'all 0.2s'}}
       onMouseEnter={e => {e.currentTarget.style.background=Y; e.currentTarget.style.color=B}}
       onMouseLeave={e => {e.currentTarget.style.background=B; e.currentTarget.style.color='#fff'}}>
      Order Now
    </a>
  )
}

export default function Products() {
  const [variant, setVariant] = useState('National')
  const { isMobile, isTablet } = useWindowSize()
  const pad = isMobile ? '40px 20px' : isTablet ? '60px 40px' : '96px 80px'

  return (
    <section id="products" style={{padding:pad,backgroundColor:'#fff',backgroundImage:'radial-gradient(circle, rgba(16,16,122,0.06) 1px, transparent 1px)',backgroundSize:'22px 22px',width:'100%'}}>
      <div style={{maxWidth:'100%'}}>

        <div style={{textAlign:'center',marginBottom:'48px'}}>
          <div style={{display:'inline-block',background:Y,color:B,fontSize:'0.62rem',fontWeight:700,letterSpacing:'3px',padding:'6px 16px',marginBottom:'14px',textTransform:'uppercase'}}>
            Our Products
          </div>
          <h2 style={{fontFamily:'Outfit',fontWeight:900,color:B,fontSize: isMobile ? '2rem' : 'clamp(2rem,4vw,3rem)',marginBottom:'8px',letterSpacing:'-1px'}}>
            Premium Quality Irons
          </h2>
          <p style={{fontFamily:'Noto Nastaliq Urdu',direction:'rtl',color:'#999',fontSize:'1rem'}}>
            ہمارے اعلیٰ معیار کے آئرن
          </p>
        </div>

        <div style={{display:'grid',gridTemplateColumns: isMobile ? '1fr' : 'repeat(2,1fr)',gap:'24px'}}>
          {products.map((p, i) => (
            <div key={i}
                 style={{background:'#fff',border:'1px solid #eee',transition:'all 0.3s'}}
                 onMouseEnter={e => {e.currentTarget.style.boxShadow='0 12px 40px rgba(16,16,122,0.10)'; e.currentTarget.style.borderColor='rgba(16,16,122,0.15)'}}
                 onMouseLeave={e => {e.currentTarget.style.boxShadow='none'; e.currentTarget.style.borderColor='#eee'}}>

              <div style={{background:'rgba(16,16,122,0.04)',padding:'48px',display:'flex',alignItems:'center',justifyContent:'center',position:'relative',borderBottom:'1px solid #eee'}}>
                <div style={{position:'absolute',top:'14px',left:'14px',background:B,color:Y,fontSize:'0.6rem',fontWeight:700,letterSpacing:'2px',padding:'5px 12px',textTransform:'uppercase'}}>
                  {p.tag}
                </div>
                <img src={i === 0 ? "/iron400.png" : "/iron.png"} alt={`MS Iron ${p.watt}W`}                     style={{width:'180px',height:'180px',objectFit:'contain',filter:'drop-shadow(0 8px 24px rgba(16,16,122,0.12))',transition:'transform 0.4s'}}
                     onMouseEnter={e => e.currentTarget.style.transform='scale(1.05)'}
                     onMouseLeave={e => e.currentTarget.style.transform='scale(1)'} />
              </div>

              <div style={{padding: isMobile ? '24px' : '32px'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'12px'}}>
                  <div>
                    <h3 style={{fontFamily:'Outfit',fontWeight:900,color:B,fontSize:'2rem',lineHeight:1,letterSpacing:'-1px'}}>{p.watt}W</h3>
                    <p style={{fontFamily:'Noto Nastaliq Urdu',direction:'rtl',color:B,fontSize:'0.9rem',marginTop:'4px',opacity:0.6}}>{p.urdu}</p>
                  </div>
                  <div style={{textAlign:'right'}}>
                    <div style={{fontFamily:'Outfit',fontWeight:900,color:B,fontSize:'1.8rem',lineHeight:1,letterSpacing:'-1px'}}>Rs. {p.price.toLocaleString()}</div>
                    <div style={{fontFamily:'Outfit',color:'#aaa',fontSize:'0.7rem',marginTop:'4px',fontWeight:500}}>Retail Price</div>
                  </div>
                </div>

                {p.hasVariant && (
                  <div style={{margin:'16px 0',padding:'16px',background:'rgba(16,16,122,0.03)',border:'1px solid rgba(16,16,122,0.08)'}}>
                    <p style={{fontFamily:'Outfit',fontWeight:600,fontSize:'0.8rem',color:B,marginBottom:'10px'}}>Select Brand:</p>
                    <div style={{display:'flex',gap:'10px'}}>
                      {['National','Panasonic'].map(v => (
                        <button key={v} onClick={() => setVariant(v)}
                                style={{fontFamily:'Outfit',fontWeight:600,fontSize:'0.82rem',padding:'9px 22px',cursor:'pointer',border:'none',background:variant===v?B:'#efefef',color:variant===v?Y:B,transition:'all 0.2s'}}>
                          {v}
                        </button>
                      ))}
                    </div>
                    <p style={{fontFamily:'Outfit',fontSize:'0.78rem',color:'#888',marginTop:'8px',fontWeight:500}}>
                      Selected: <strong style={{color:B}}>{variant} 1000W Iron</strong>
                    </p>
                  </div>
                )}

                <ul style={{listStyle:'none',margin:'16px 0',padding:0}}>
                  {p.features.map((f,j) => (
                    <li key={j} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 0',borderBottom:'1px solid #f5f5f5'}}>
                      <span style={{fontFamily:'Outfit',color:'#444',fontSize:'0.83rem',display:'flex',alignItems:'center',gap:'10px',fontWeight:500}}>
                        <span style={{width:'7px',height:'7px',borderRadius:'50%',background:Y,border:`2px solid ${B}`,display:'inline-block',flexShrink:0}}></span>
                        {f.en}
                      </span>
                      <span style={{fontFamily:'Noto Nastaliq Urdu',direction:'rtl',color:'#aaa',fontSize:'0.8rem'}}>{f.ur}</span>
                    </li>
                  ))}
                </ul>

                <div style={{background:'rgba(16,16,122,0.03)',padding:'12px 16px',fontSize:'0.82rem',color:'#555',marginBottom:'20px',display:'flex',justifyContent:'space-between',alignItems:'center',border:'1px solid rgba(16,16,122,0.08)'}}>
                  <span style={{fontFamily:'Outfit',fontWeight:500}}><strong style={{color:B,fontWeight:700}}>COD Charges:</strong> +Rs. 350</span>
                  <span style={{fontFamily:'Noto Nastaliq Urdu',direction:'rtl',fontSize:'0.78rem',color:'#aaa'}}>کیش آن ڈیلیوری</span>
                </div>

                <OrderBtn />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}