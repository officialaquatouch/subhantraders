import useWindowSize from '../hooks/useWindowSize'
const Y = '#FFCC00'
const B = '#10107A'

const links = [
  { label:'Products', href:'#products' },
  { label:'Why Us',   href:'#about'    },
  { label:'Order',    href:'#order'    },
  { label:'Contact',  href:'#contact'  },
]

export default function Footer() {
  const { isMobile, isTablet } = useWindowSize()
  const pad = isMobile ? '48px 20px 32px' : isTablet ? '60px 40px 32px' : '80px 80px 40px'

  return (
    <footer style={{background:B,width:'100%',position:'relative',overflow:'hidden',backgroundImage:'radial-gradient(circle, rgba(255,204,0,0.07) 1px, transparent 1px)',backgroundSize:'22px 22px'}}>

      <div style={{position:'relative',padding:pad,display:'grid',gridTemplateColumns:isMobile?'1fr':isTablet?'1fr 1fr':'1.6fr 1fr 1fr',gap:isMobile?'40px':'60px'}}>

        {/* Brand */}
        <div>
          <div style={{display:'flex',alignItems:'center',gap:'12px',marginBottom:'20px'}}>
            <img src="/logo.png" alt="Subhan Traders" style={{height:'40px',width:'auto'}} />
            <div style={{borderLeft:`3px solid ${Y}`,paddingLeft:'10px'}}>
              <div style={{fontFamily:'Outfit',fontWeight:800,color:'#fff',fontSize:'1.1rem',letterSpacing:'1px',lineHeight:1.1,textTransform:'uppercase'}}>
                Subhan Traders
              </div>
              <div style={{fontFamily:'Outfit',fontWeight:700,color:B,fontSize:'0.52rem',letterSpacing:'3px',textTransform:'uppercase',marginTop:'3px',background:Y,padding:'2px 6px',display:'inline-block'}}>
                MS-IRON
              </div>
            </div>
          </div>
          <p style={{fontFamily:'Outfit',color:'rgba(255,255,255,0.65)',fontSize:'0.88rem',lineHeight:1.9,marginBottom:'14px',fontWeight:400,maxWidth:'300px'}}>
            Premium quality irons manufactured at our own factory in Gujranwala. No middleman — best price guaranteed.
          </p>
          <p style={{fontFamily:'Noto Nastaliq Urdu',direction:'rtl',color:'rgba(255,255,255,0.35)',fontSize:'0.85rem',lineHeight:2}}>
            گوجرانوالہ میں تیار — سارے پاکستان میں ڈیلیوری
          </p>
          <div style={{width:'44px',height:'3px',background:Y,marginTop:'20px'}} />
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{fontFamily:'Outfit',fontWeight:700,color:Y,fontSize:'0.68rem',letterSpacing:'3px',textTransform:'uppercase',marginBottom:'24px'}}>
            Quick Links
          </h4>
          <ul style={{listStyle:'none',padding:0,margin:0,display:'flex',flexDirection:'column',gap:'4px'}}>
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href}
                   style={{fontFamily:'Outfit',fontWeight:500,color:'rgba(255,255,255,0.6)',fontSize:'0.92rem',textDecoration:'none',transition:'all 0.2s',display:'flex',alignItems:'center',gap:'8px',padding:'7px 0'}}
                   onMouseEnter={e => {e.currentTarget.style.color=Y; e.currentTarget.style.paddingLeft='6px'}}
                   onMouseLeave={e => {e.currentTarget.style.color='rgba(255,255,255,0.6)'; e.currentTarget.style.paddingLeft='0'}}>
                  <span style={{width:'5px',height:'5px',borderRadius:'50%',background:Y,display:'inline-block',flexShrink:0}}></span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{fontFamily:'Outfit',fontWeight:700,color:Y,fontSize:'0.68rem',letterSpacing:'3px',textTransform:'uppercase',marginBottom:'24px'}}>
            Contact
          </h4>
          <div style={{display:'flex',flexDirection:'column',gap:'18px'}}>
            <div>
              <div style={{fontFamily:'Outfit',fontWeight:600,color:'rgba(255,204,0,0.5)',fontSize:'0.62rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'6px'}}>Phone</div>
              <a href="tel:+923305683888" style={{display:'block',fontFamily:'Outfit',fontWeight:600,color:'rgba(255,255,255,0.8)',fontSize:'0.92rem',textDecoration:'none',marginBottom:'4px',transition:'color 0.2s'}}
                 onMouseEnter={e => e.currentTarget.style.color=Y} onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,0.8)'}>0330-5683888</a>
              <a href="tel:+923267415120" style={{display:'block',fontFamily:'Outfit',fontWeight:600,color:'rgba(255,255,255,0.8)',fontSize:'0.92rem',textDecoration:'none',transition:'color 0.2s'}}
                 onMouseEnter={e => e.currentTarget.style.color=Y} onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,0.8)'}>0326-7415120</a>
            </div>
            <div>
              <div style={{fontFamily:'Outfit',fontWeight:600,color:'rgba(255,204,0,0.5)',fontSize:'0.62rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'6px'}}>Address</div>
              <p style={{fontFamily:'Outfit',color:'rgba(255,255,255,0.8)',fontSize:'0.9rem',lineHeight:1.75,fontWeight:400}}>Ghanta Ghar, Gujranwala,<br/>Punjab, Pakistan</p>
            </div>
            <div>
              <div style={{fontFamily:'Outfit',fontWeight:600,color:'rgba(255,204,0,0.5)',fontSize:'0.62rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'6px'}}>Hours</div>
              <p style={{fontFamily:'Outfit',color:'rgba(255,255,255,0.8)',fontSize:'0.9rem',fontWeight:400}}>Mon – Sat, 9:00 AM – 7:00 PM</p>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div style={{borderTop:'1px solid rgba(255,204,0,0.12)',padding:isMobile?'16px 20px':'18px 80px',display:'flex',flexDirection:isMobile?'column':'row',alignItems:'center',justifyContent:'space-between',gap:'8px'}}>
        <p style={{fontFamily:'Outfit',color:'rgba(255,255,255,0.4)',fontSize:'0.75rem',fontWeight:400,textAlign:isMobile?'center':'left'}}>
          © 2025 Subhan Traders – MS Iron. Gujranwala, Punjab, Pakistan.
        </p>
        <p style={{fontFamily:'Outfit',color:'rgba(255,255,255,0.3)',fontSize:'0.75rem',fontWeight:400}}>
          Made in Pakistan
        </p>
      </div>

    </footer>
  )
}