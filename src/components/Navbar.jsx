import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import useWindowSize from '../hooks/useWindowSize'

const Y = '#FFCC00'
const B = '#10107A'

const links = [
  { label: 'Products', href: '#products' },
  { label: 'Why Us',   href: '#about'    },
  { label: 'Order',    href: '#order'    },
  { label: 'Contact',  href: '#contact'  },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(null)
  const { isMobile } = useWindowSize()

  return (
    <nav style={{
      position:'fixed',top:0,left:0,right:0,zIndex:999,
      background:B,
      boxShadow:'0 4px 24px rgba(16,16,122,0.35)',
    }}>
      <div style={{width:'100%',padding: isMobile ? '0 20px' : '0 80px',height:'70px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>

        <a href="#" style={{display:'flex',alignItems:'center',gap:'12px',textDecoration:'none'}}>
          <img src="/logo.png" alt="Subhan Traders" style={{height: isMobile ? '34px' : '42px',width:'auto'}} />
          <div style={{borderLeft:`3px solid ${Y}`,paddingLeft:'10px'}}>
            <div style={{fontFamily:'Outfit',fontWeight:800,color:'#fff',fontSize: isMobile ? '0.95rem' : '1.15rem',letterSpacing:'1px',lineHeight:1.1,textTransform:'uppercase'}}>
              Subhan Traders
            </div>
            <div style={{fontFamily:'Outfit',fontWeight:700,color:B,fontSize:'0.52rem',letterSpacing:'3px',textTransform:'uppercase',marginTop:'3px',background:Y,padding:'2px 6px',display:'inline-block'}}>
              MS-IRON
            </div>
          </div>
        </a>

        {/* Desktop */}
        {!isMobile && (
          <div style={{display:'flex',alignItems:'center',gap:'40px'}}>
            {links.map(l => (
              <a key={l.href} href={l.href}
                 style={{fontFamily:'Outfit',fontWeight:600,fontSize:'1rem',color: hovered===l.href ? Y : '#fff',textDecoration:'none',transition:'all 0.2s',letterSpacing:'0.5px'}}
                 onMouseEnter={() => setHovered(l.href)}
                 onMouseLeave={() => setHovered(null)}>
                {l.label}
              </a>
            ))}
            <a href="#order"
               style={{fontFamily:'Outfit',fontWeight:700,fontSize:'0.88rem',background:Y,color:B,padding:'11px 30px',textDecoration:'none',transition:'all 0.25s',letterSpacing:'0.5px'}}
               onMouseEnter={e => {e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 24px rgba(255,204,0,0.45)'}}
               onMouseLeave={e => {e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none'}}>
              Order Now
            </a>
          </div>
        )}

        {/* Mobile toggle */}
        {isMobile && (
          <button onClick={() => setOpen(o => !o)}
                  style={{background:'none',border:'none',cursor:'pointer',color:Y,padding:'4px'}}>
            {open ? <X size={24}/> : <Menu size={24}/>}
          </button>
        )}
      </div>

      {/* Mobile menu */}
      {isMobile && open && (
        <div style={{background:B,borderTop:'1px solid rgba(255,204,0,0.15)',padding:'12px 20px',display:'flex',flexDirection:'column',gap:'4px'}}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
               style={{fontFamily:'Outfit',fontWeight:600,fontSize:'0.95rem',color:'#fff',textDecoration:'none',padding:'12px 0',borderBottom:'1px solid rgba(255,204,0,0.1)',transition:'color 0.2s'}}
               onMouseEnter={e => e.currentTarget.style.color=Y}
               onMouseLeave={e => e.currentTarget.style.color='#fff'}>
              {l.label}
            </a>
          ))}
          <a href="#order" onClick={() => setOpen(false)}
             style={{fontFamily:'Outfit',fontWeight:700,fontSize:'0.88rem',background:Y,color:B,padding:'14px',textAlign:'center',textDecoration:'none',marginTop:'8px'}}>
            Order Now
          </a>
        </div>
      )}
    </nav>
  )
}