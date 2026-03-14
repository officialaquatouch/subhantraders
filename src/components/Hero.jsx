import useWindowSize from '../hooks/useWindowSize'
const Y = '#FFCC00'
const B = '#10107A'

export default function Hero() {
  const { isMobile, isTablet } = useWindowSize()

  return (
    <section style={{
      minHeight:'100vh',
      paddingTop:'70px',
      display:'flex',
      alignItems:'center',
      width:'100%',
      backgroundColor:'#ffffff',
      backgroundImage:'radial-gradient(circle, rgba(16,16,122,0.07) 1px, transparent 1px)',
      backgroundSize:'22px 22px',
      position:'relative',
      overflow:'hidden'
    }}>
      <div style={{
        width:'100%',
        padding: isMobile ? '40px 20px' : isTablet ? '40px 40px' : '60px 80px',
        display:'grid',
        gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 1fr',
        gap: isMobile ? '40px' : '80px',
        alignItems:'center',
        position:'relative',zIndex:1
      }}>

        {/* Left */}
        <div>
          <div style={{display:'inline-flex',alignItems:'center',gap:'8px',background:B,color:Y,fontSize:'0.6rem',fontWeight:700,letterSpacing:'3px',padding:'7px 16px',marginBottom:'24px',textTransform:'uppercase'}}>
            <span style={{width:'6px',height:'6px',borderRadius:'50%',background:Y,display:'inline-block'}}></span>
            Direct Factory — Gujranwala, Pakistan
          </div>

          <h1 style={{fontFamily:'Outfit',fontWeight:900,lineHeight:1,marginBottom:'4px',letterSpacing:'-2px'}}>
            <span style={{display:'block',color:B,fontSize: isMobile ? '3.5rem' : 'clamp(3.5rem,7vw,6.5rem)'}}>SUBHAN</span>
            <span style={{display:'block',color:Y,fontSize: isMobile ? '3.5rem' : 'clamp(3.5rem,7vw,6.5rem)'}}>TRADERS</span>
          </h1>

          <div style={{display:'flex',alignItems:'center',gap:'12px',margin:'16px 0 20px'}}>
            <div style={{height:'2px',width:'32px',background:Y}}></div>
            <span style={{fontFamily:'Outfit',fontWeight:700,color:B,fontSize:'0.8rem',letterSpacing:'5px',textTransform:'uppercase',opacity:0.5}}>MS-IRON</span>
            <div style={{height:'2px',width:'32px',background:Y}}></div>
          </div>

          <p style={{fontFamily:'Outfit',color:'#444',fontSize: isMobile ? '0.9rem' : '1rem',lineHeight:1.85,maxWidth:'480px',marginBottom:'32px',fontWeight:400}}>
            Crafted for durability. Built for performance. MS Iron is manufactured
            at our own factory in Gujranwala — no middleman, best price guaranteed.
            Cash on Delivery across all of Pakistan.
          </p>

          <div style={{display:'flex',gap:'12px',flexWrap:'wrap',marginBottom:'40px'}}>
            <a href="#order"
               style={{fontFamily:'Outfit',fontWeight:700,fontSize:'0.9rem',background:B,color:'#fff',padding:'14px 36px',textDecoration:'none',transition:'all 0.25s'}}
               onMouseEnter={e => {e.currentTarget.style.background=Y; e.currentTarget.style.color=B; e.currentTarget.style.transform='translateY(-2px)'}}
               onMouseLeave={e => {e.currentTarget.style.background=B; e.currentTarget.style.color='#fff'; e.currentTarget.style.transform='translateY(0)'}}>
              Order Now
            </a>
            <a href="#products"
               style={{fontFamily:'Outfit',fontWeight:700,fontSize:'0.9rem',background:Y,color:B,padding:'14px 36px',textDecoration:'none',transition:'all 0.25s'}}
               onMouseEnter={e => {e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 10px 28px rgba(255,204,0,0.4)'}}
               onMouseLeave={e => {e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none'}}>
              View Products
            </a>
          </div>

          {/* Stats */}
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',borderTop:'2px solid rgba(16,16,122,0.1)',paddingTop:'28px'}}>
            {[
              { n:'5000+', l:'Customers'  },
              { n:'COD',   l:'Available'  },
              { n:'2 Yr',  l:'Warranty'   },
              { n:'70%',   l:'Energy Save'},
            ].map((s,i) => (
              <div key={i} style={{textAlign:'center',borderRight:i<3?'1px solid rgba(16,16,122,0.1)':'none',padding:'0 4px'}}>
                <div style={{fontFamily:'Outfit',fontWeight:900,color:B,fontSize: isMobile ? '1.3rem' : '1.8rem',letterSpacing:'-1px'}}>{s.n}</div>
                <div style={{fontFamily:'Outfit',color:'#888',fontSize:'0.55rem',letterSpacing:'1.5px',textTransform:'uppercase',marginTop:'4px',fontWeight:600}}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - hide on mobile */}
        {!isMobile && (
          <div style={{display:'flex',alignItems:'center',justifyContent:'center',position:'relative',minHeight:'500px'}}>
            <div style={{position:'absolute',width:'650px',height:'650px',borderRadius:'50%',background:'radial-gradient(circle, rgba(16,16,122,0.18) 0%, rgba(16,16,122,0.08) 35%, transparent 70%)',filter:'blur(32px)'}} />
            <div style={{position:'absolute',width:'450px',height:'450px',borderRadius:'50%',background:'radial-gradient(circle, rgba(255,204,0,0.15) 0%, rgba(255,204,0,0.05) 40%, transparent 70%)',filter:'blur(20px)'}} />
            <img src="/iron.png" alt="MS Iron"
                 style={{width:'100%',maxWidth:'460px',position:'relative',zIndex:2,filter:'drop-shadow(0 24px 48px rgba(16,16,122,0.25))',animation:'float 5s ease-in-out infinite'}} />
            <div style={{position:'absolute',top:'8%',right:'0%',background:B,color:Y,fontFamily:'Outfit',fontWeight:700,fontSize:'0.7rem',letterSpacing:'1px',padding:'8px 16px',zIndex:3,textTransform:'uppercase'}}>
              70% Energy Saving
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes float {
          0%,100% { transform:translateY(0); }
          50% { transform:translateY(-16px); }
        }
      `}</style>
    </section>
  )
}