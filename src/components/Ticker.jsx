const items = [
  'Cash on Delivery',
  'Wholesale Available',
  'Direct Factory — Gujranwala',
  'All Pakistan Delivery',
  '2 Year Warranty',
  '70% Energy Saving — 400W Model',
]

export default function Ticker() {
  const doubled = [...items, ...items]
  return (
    <div style={{background:'#10107A',overflow:'hidden',padding:'13px 0',width:'100%'}}>
      <div style={{display:'flex',whiteSpace:'nowrap',animation:'ticker 28s linear infinite'}}>
        {doubled.map((item, i) => (
          <span key={i} style={{display:'inline-flex',alignItems:'center',gap:'24px',padding:'0 24px',fontFamily:'Outfit',fontWeight:600,fontSize:'0.7rem',letterSpacing:'2px',textTransform:'uppercase',color:'#FFCC00'}}>
            {item}
            <span style={{color:'rgba(255,255,255,0.2)',fontSize:'0.45rem'}}>&#9670;</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes ticker {
          from { transform:translateX(0); }
          to { transform:translateX(-50%); }
        }
      `}</style>
    </div>
  )
}