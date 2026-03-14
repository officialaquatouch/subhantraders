import useWindowSize from '../hooks/useWindowSize'
const Y = '#FFCC00'
const B = '#10107A'

const reasons = [
  { num:'01', title:'Direct Factory',      en:'We manufacture in Gujranwala ourselves. No middleman — best price always guaranteed.',        ur:'ہم خود گوجرانوالہ میں بناتے ہیں۔' },
  { num:'02', title:'Cash on Delivery',    en:'Pay only when you receive at your door. Safe and convenient across all of Pakistan.',          ur:'پہلے مال آئے، پھر پیسے دیں۔' },
  { num:'03', title:'Wholesale Available', en:'Special bulk pricing for dealers. Builty service via TCS, Leopards and local bus service.',    ur:'ڈیلرز کے لیے خصوصی ریٹ۔' },
  { num:'04', title:'2 Year Warranty',     en:'Every MS Iron comes with 2-year warranty. Any defect and we replace it. No questions asked.', ur:'ہر آئرن پر دو سال کی وارنٹی۔' },
]

export default function WhyUs() {
  const { isMobile, isTablet } = useWindowSize()
  const pad = isMobile ? '40px 20px' : isTablet ? '60px 40px' : '96px 80px'

  return (
    <section id="about" style={{padding:pad,backgroundColor:'#fff',backgroundImage:'radial-gradient(circle, rgba(16,16,122,0.06) 1px, transparent 1px)',backgroundSize:'22px 22px',width:'100%'}}>
      <div>

        <div style={{textAlign:'center',marginBottom:'48px'}}>
          <div style={{display:'inline-block',background:Y,color:B,fontSize:'0.62rem',fontWeight:700,letterSpacing:'3px',padding:'6px 16px',marginBottom:'14px',textTransform:'uppercase'}}>
            Why Choose Us
          </div>
          <h2 style={{fontFamily:'Outfit',fontWeight:900,color:B,fontSize:isMobile?'2rem':'clamp(2rem,4vw,3rem)',marginBottom:'8px',letterSpacing:'-1px'}}>
            Why Subhan Traders
          </h2>
          <p style={{fontFamily:'Noto Nastaliq Urdu',direction:'rtl',color:'#999',fontSize:'1rem'}}>
            ہم کیوں بہترین ہیں
          </p>
        </div>

        {/* Cards */}
        <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr':isTablet?'repeat(2,1fr)':'repeat(4,1fr)',gap:'2px',marginBottom:'48px'}}>
          {reasons.map((r,i) => (
            <div key={i}
                 style={{background:'rgba(16,16,122,0.02)',padding:'36px 28px',transition:'all 0.3s',borderTop:'3px solid transparent',cursor:'default'}}
                 onMouseEnter={e => {e.currentTarget.style.borderTopColor=Y; e.currentTarget.style.background='#fff'; e.currentTarget.style.boxShadow='0 4px 24px rgba(16,16,122,0.08)'}}
                 onMouseLeave={e => {e.currentTarget.style.borderTopColor='transparent'; e.currentTarget.style.background='rgba(16,16,122,0.02)'; e.currentTarget.style.boxShadow='none'}}>
              <div style={{fontFamily:'Outfit',fontWeight:900,fontSize:'3rem',color:B,opacity:0.06,lineHeight:1,marginBottom:'16px',letterSpacing:'-2px'}}>
                {r.num}
              </div>
              <h3 style={{fontFamily:'Outfit',fontWeight:700,color:B,fontSize:'1rem',marginBottom:'10px'}}>{r.title}</h3>
              <p style={{fontFamily:'Outfit',color:'#555',fontSize:'0.83rem',lineHeight:1.8,marginBottom:'10px',fontWeight:400}}>{r.en}</p>
              <p style={{fontFamily:'Noto Nastaliq Urdu',direction:'rtl',color:'#aaa',fontSize:'0.82rem',lineHeight:2}}>{r.ur}</p>
            </div>
          ))}
        </div>

        {/* Energy Banner */}
        <div style={{background:B,backgroundImage:'radial-gradient(circle, rgba(255,204,0,0.08) 1px, transparent 1px)',backgroundSize:'22px 22px',padding:isMobile?'36px 24px':'56px 64px',display:'flex',flexDirection:isMobile?'column':'row',alignItems:isMobile?'flex-start':'center',justifyContent:'space-between',gap:'32px'}}>
          <div style={{flex:1}}>
            <p style={{fontFamily:'Outfit',fontWeight:600,color:Y,fontSize:'0.68rem',letterSpacing:'3px',textTransform:'uppercase',marginBottom:'10px'}}>Energy Efficiency</p>
            <h3 style={{fontFamily:'Outfit',fontWeight:900,color:'#fff',fontSize:isMobile?'1.5rem':'clamp(1.5rem,3vw,2.2rem)',marginBottom:'10px',letterSpacing:'-1px'}}>
              400W Model — <span style={{color:Y}}>70% Energy Saving</span>
            </h3>
            <p style={{fontFamily:'Noto Nastaliq Urdu',direction:'rtl',color:'rgba(255,255,255,0.5)',fontSize:'0.9rem',marginBottom:'12px'}}>
              400 واٹ کا آئرن — بجلی کے بل میں 70% کمی
            </p>
            <p style={{fontFamily:'Outfit',color:'rgba(255,255,255,0.6)',fontSize:'0.88rem',lineHeight:1.85,maxWidth:'520px',fontWeight:400}}>
              Our 400W MS Iron delivers the same powerful pressing performance as a regular iron while consuming 70% less electricity.
            </p>
          </div>
          <div style={{textAlign:'center',flexShrink:0}}>
            <div style={{fontFamily:'Outfit',fontWeight:900,color:Y,fontSize:isMobile?'4rem':'6rem',lineHeight:1,letterSpacing:'-4px'}}>70%</div>
            <div style={{fontFamily:'Outfit',color:'rgba(255,255,255,0.4)',fontSize:'0.68rem',letterSpacing:'3px',textTransform:'uppercase',marginTop:'6px',fontWeight:600}}>Energy Saving</div>
          </div>
        </div>

      </div>
    </section>
  )
}