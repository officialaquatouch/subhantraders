import useWindowSize from '../hooks/useWindowSize'
const Y = '#FFCC00'
const B = '#10107A'

const reviews = [
  { name:'Ahmed Hassan',  city:'Lahore',     ur:'400 واٹ والا آئرن لیا — بجلی کا بل واقعی کم آیا۔ پریس بھی بالکل ٹھیک ہوتی ہے۔ قیمت بھی مناسب ہے اور فیکٹری سے سیدھا ملا۔' },
  { name:'Saleem Akhtar', city:'Faisalabad', ur:'ہول سیل آرڈر دیا 30 پیس کا — بلٹی سے آئے، سب سہی حالت میں۔ 1000 واٹ والا آئرن دکان پر خوب چلتا ہے۔' },
  { name:'Rizwana Bibi',  city:'Rawalpindi', ur:'کیش آن ڈیلیوری کا آپشن بہت اچھا ہے۔ پہلے مال دیکھا، پھر پیسے دیے۔ آئرن بھاری اور نان اسٹک ہے۔' },
]

export default function Testimonials() {
  const { isMobile, isTablet } = useWindowSize()
  const pad = isMobile ? '40px 20px' : isTablet ? '60px 40px' : '96px 80px'

  return (
    <section style={{padding:pad,backgroundColor:'#fff',backgroundImage:'radial-gradient(circle, rgba(16,16,122,0.06) 1px, transparent 1px)',backgroundSize:'22px 22px',width:'100%'}}>

      <div style={{textAlign:'center',marginBottom:'48px'}}>
        <div style={{display:'inline-block',background:Y,color:B,fontSize:'0.62rem',fontWeight:700,letterSpacing:'3px',padding:'6px 16px',marginBottom:'14px',textTransform:'uppercase'}}>
          Customer Reviews
        </div>
        <h2 style={{fontFamily:'Outfit',fontWeight:900,color:B,fontSize:isMobile?'2rem':'clamp(2rem,4vw,3rem)',marginBottom:'8px',letterSpacing:'-1px'}}>
          What Our Customers Say
        </h2>
        <p style={{fontFamily:'Noto Nastaliq Urdu',direction:'rtl',color:'#999',fontSize:'1rem'}}>
          ہمارے گاہکوں کی رائے
        </p>
      </div>

      <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr':isTablet?'repeat(2,1fr)':'repeat(3,1fr)',gap:'24px'}}>
        {reviews.map((r,i) => (
          <div key={i}
               style={{padding:'36px',border:'1px solid rgba(16,16,122,0.08)',transition:'all 0.3s',background:'#fff'}}
               onMouseEnter={e => {e.currentTarget.style.borderColor=Y; e.currentTarget.style.boxShadow='0 12px 40px rgba(16,16,122,0.08)'; e.currentTarget.style.transform='translateY(-4px)'}}
               onMouseLeave={e => {e.currentTarget.style.borderColor='rgba(16,16,122,0.08)'; e.currentTarget.style.boxShadow='none'; e.currentTarget.style.transform='translateY(0)'}}>
            <div style={{display:'flex',gap:'3px',marginBottom:'20px'}}>
              {[1,2,3,4,5].map(s => <span key={s} style={{color:Y,fontSize:'1rem'}}>★</span>)}
            </div>
            <p style={{fontFamily:'Noto Nastaliq Urdu',direction:'rtl',color:'#444',fontSize:'0.92rem',lineHeight:2.2,marginBottom:'24px'}}>
              {r.ur}
            </p>
            <div style={{display:'flex',alignItems:'center',gap:'12px',borderTop:'1px solid rgba(16,16,122,0.06)',paddingTop:'20px'}}>
              <div style={{width:'40px',height:'40px',background:B,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                <span style={{fontFamily:'Outfit',fontWeight:800,color:Y,fontSize:'0.9rem'}}>{r.name.charAt(0)}</span>
              </div>
              <div>
                <div style={{fontFamily:'Outfit',fontWeight:700,color:B,fontSize:'0.9rem'}}>{r.name}</div>
                <div style={{fontFamily:'Outfit',color:'#aaa',fontSize:'0.75rem',fontWeight:500}}>{r.city}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  )
}