import useWindowSize from '../hooks/useWindowSize'
const Y = '#FFCC00'
const B = '#10107A'

export default function Contact() {
  const { isMobile, isTablet } = useWindowSize()
  const pad = isMobile ? '40px 20px' : isTablet ? '60px 40px' : '96px 80px'

  return (
    <section id="contact" style={{padding:pad,backgroundColor:'rgba(16,16,122,0.02)',backgroundImage:'radial-gradient(circle, rgba(16,16,122,0.06) 1px, transparent 1px)',backgroundSize:'22px 22px',width:'100%'}}>

      <div style={{textAlign:'center',marginBottom:'48px'}}>
        <div style={{display:'inline-block',background:Y,color:B,fontSize:'0.62rem',fontWeight:700,letterSpacing:'3px',padding:'6px 16px',marginBottom:'14px',textTransform:'uppercase'}}>
          Get In Touch
        </div>
        <h2 style={{fontFamily:'Outfit',fontWeight:900,color:B,fontSize:isMobile?'2rem':'clamp(2rem,4vw,3rem)',marginBottom:'8px',letterSpacing:'-1px'}}>
          Contact Us
        </h2>
        <p style={{fontFamily:'Noto Nastaliq Urdu',direction:'rtl',color:'#aaa',fontSize:'1rem'}}>
          ہم سے رابطہ کریں
        </p>
      </div>

      <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr':isTablet?'1fr':'repeat(3,1fr)',gap:'24px'}}>

        <div style={{background:'#fff',padding:'44px',border:'1px solid rgba(16,16,122,0.08)',textAlign:'center',transition:'all 0.3s'}}
             onMouseEnter={e => {e.currentTarget.style.borderColor=Y; e.currentTarget.style.boxShadow='0 12px 40px rgba(16,16,122,0.10)'; e.currentTarget.style.transform='translateY(-4px)'}}
             onMouseLeave={e => {e.currentTarget.style.borderColor='rgba(16,16,122,0.08)'; e.currentTarget.style.boxShadow='none'; e.currentTarget.style.transform='translateY(0)'}}>
          <div style={{width:'54px',height:'54px',background:B,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 20px'}}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFCC00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
            </svg>
          </div>
          <div style={{fontFamily:'Outfit',fontWeight:700,color:B,fontSize:'0.68rem',letterSpacing:'3px',textTransform:'uppercase',marginBottom:'16px'}}>Phone / WhatsApp</div>
          <a href="tel:+923305683888" style={{display:'block',fontFamily:'Outfit',fontWeight:700,color:B,fontSize:'1.05rem',textDecoration:'none',marginBottom:'6px',transition:'color 0.2s'}}
             onMouseEnter={e => e.currentTarget.style.color=Y} onMouseLeave={e => e.currentTarget.style.color=B}>0330-5683888</a>
          <a href="tel:+923267415120" style={{display:'block',fontFamily:'Outfit',fontWeight:700,color:B,fontSize:'1.05rem',textDecoration:'none',transition:'color 0.2s'}}
             onMouseEnter={e => e.currentTarget.style.color=Y} onMouseLeave={e => e.currentTarget.style.color=B}>0326-7415120</a>
        </div>

        <div style={{background:B,backgroundImage:'radial-gradient(circle, rgba(255,204,0,0.08) 1px, transparent 1px)',backgroundSize:'22px 22px',padding:'44px',textAlign:'center',transition:'all 0.3s'}}
             onMouseEnter={e => {e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='0 12px 40px rgba(16,16,122,0.25)'}}
             onMouseLeave={e => {e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none'}}>
          <div style={{width:'54px',height:'54px',background:Y,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 20px'}}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10107A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <div style={{fontFamily:'Outfit',fontWeight:700,color:Y,fontSize:'0.68rem',letterSpacing:'3px',textTransform:'uppercase',marginBottom:'16px'}}>Factory Address</div>
          <p style={{fontFamily:'Outfit',fontWeight:700,color:'#fff',fontSize:'1.05rem',lineHeight:1.8}}>Ghanta Ghar,<br/>Gujranwala, Punjab</p>
        </div>

        <div style={{background:'#fff',padding:'44px',border:'1px solid rgba(16,16,122,0.08)',textAlign:'center',transition:'all 0.3s'}}
             onMouseEnter={e => {e.currentTarget.style.borderColor=Y; e.currentTarget.style.boxShadow='0 12px 40px rgba(16,16,122,0.10)'; e.currentTarget.style.transform='translateY(-4px)'}}
             onMouseLeave={e => {e.currentTarget.style.borderColor='rgba(16,16,122,0.08)'; e.currentTarget.style.boxShadow='none'; e.currentTarget.style.transform='translateY(0)'}}>
          <div style={{width:'54px',height:'54px',background:B,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 20px'}}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFCC00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div style={{fontFamily:'Outfit',fontWeight:700,color:B,fontSize:'0.68rem',letterSpacing:'3px',textTransform:'uppercase',marginBottom:'16px'}}>Business Hours</div>
          <p style={{fontFamily:'Outfit',fontWeight:700,color:B,fontSize:'1.05rem'}}>Monday – Saturday</p>
          <p style={{fontFamily:'Outfit',color:'#777',fontSize:'0.92rem',marginTop:'6px',fontWeight:500}}>9:00 AM – 7:00 PM</p>
        </div>

      </div>
    </section>
  )
}