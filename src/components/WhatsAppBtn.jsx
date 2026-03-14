import { useState } from 'react'

export default function WhatsAppBtn() {
  const [hovered, setHovered] = useState(false)
  const msg = encodeURIComponent('Assalamu Alaikum! MS Iron ka order karna hai.')

  return (
    <div style={{position:'fixed',bottom:'32px',right:'32px',zIndex:9999,display:'flex',alignItems:'center',justifyContent:'flex-end'}}>
      <a href={`https://wa.me/923305683888?text=${msg}`}
         target="_blank"
         rel="noreferrer"
         onMouseEnter={() => setHovered(true)}
         onMouseLeave={() => setHovered(false)}
         style={{
           display:'flex',
           alignItems:'center',
           justifyContent:'center',
           gap: hovered ? '10px' : '0',
           background:'#25D366',
           color:'#fff',
           textDecoration:'none',
           height:'56px',
           width: hovered ? 'auto' : '56px',
           minWidth:'56px',
           padding: hovered ? '0 24px' : '0',
           borderRadius:'56px',
           boxShadow: hovered
             ? '0 8px 32px rgba(37,211,102,0.6)'
             : '0 4px 20px rgba(37,211,102,0.45)',
           transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
           transition:'all 0.35s cubic-bezier(0.34,1.56,0.64,1)',
         }}>

        {/* Icon */}
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white" style={{flexShrink:0}}>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.118 1.532 5.845L.057 23.428a.5.5 0 00.609.61l5.68-1.493A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.91 0-3.694-.5-5.24-1.373l-.374-.215-3.874 1.018 1.04-3.79-.234-.389A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>

        {/* Text */}
        <span style={{
          fontFamily:'Outfit',
          fontWeight:700,
          fontSize:'0.88rem',
          whiteSpace:'nowrap',
          overflow:'hidden',
          maxWidth: hovered ? '160px' : '0px',
          opacity: hovered ? 1 : 0,
          transition:'all 0.3s ease',
        }}>
          Order on WhatsApp
        </span>

      </a>
    </div>
  )
}