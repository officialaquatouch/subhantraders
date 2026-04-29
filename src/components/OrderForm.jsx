import { useState } from 'react'
import toast from 'react-hot-toast'
import useWindowSize from '../hooks/useWindowSize'

const Y = '#FFCC00'
const B = '#10107A'

const PRODUCTS = [
  { label:'400W National Iron — Rs. 2,999',       value:'400W National Iron',       price:2999 },
  { label:'1000W National Iron — Rs. 3,200',      value:'1000W National Iron',      price:3200 },
  { label:'1000W Panasonic Iron — Rs. 3,200',     value:'1000W Panasonic Iron',     price:3200 },
  { label:'Wholesale Order — Contact for Rates',  value:'Wholesale Order',          price:0    },
]

const PROVINCES = ['Azad Kashmir','Balochistan','FATA','Gilgit Baltistan','Islamabad Capital Territory','Khyber Pakhtunkhwa','Punjab','Sindh']

export default function OrderForm() {
  const { isMobile, isTablet } = useWindowSize()
  const pad = isMobile ? '40px 20px' : isTablet ? '60px 40px' : '96px 80px'

  const [form, setForm] = useState({
    firstName:'', lastName:'', phone:'', email:'',
    street:'', city:'', province:'Punjab', postcode:'',
    product:PRODUCTS[0].value, unit_price:PRODUCTS[0].price,
    quantity:1, note:''
  })
  const [loading, setLoading] = useState(false)

  const sel = PRODUCTS.find(p => p.value === form.product)
  const subtotal = (sel?.price || 0) * form.quantity
  const cod = subtotal > 0 ? 350 : 0
  const total = subtotal + cod

  function handleChange(e) {
    const { name, value } = e.target
    if (name === 'product') {
      const prod = PRODUCTS.find(p => p.value === value)
      setForm(f => ({ ...f, product:value, unit_price:prod?.price||0 }))
    } else {
      setForm(f => ({ ...f, [name]:value }))
    }
  }

  const inp = {
    width:'100%', border:'1px solid #ddd', padding:'12px 14px',
    fontSize:'0.88rem', fontFamily:'Outfit', outline:'none',
    color:B, background:'#fff', transition:'border 0.2s'
  }
  const lbl = {
    fontFamily:'Outfit', fontWeight:600, fontSize:'0.75rem',
    color:B, display:'block', marginBottom:'6px', letterSpacing:'0.5px'
  }

  async function handleSubmit() {
    if (!form.firstName || !form.phone) {
      toast.error('Please enter your name and phone number!')
      return
    }
    setLoading(true)
    try {
      const payload = {
        name:`${form.firstName} ${form.lastName}`.trim(),
        phone:form.phone,
        city:`${form.city}, ${form.province}`,
        product:form.product,
        unit_price:form.unit_price,
        quantity:form.quantity,
        note:`Email:${form.email} | Street:${form.street} | Postcode:${form.postcode} | Note:${form.note}`
      }
      const res = await fetch('https://subhantraders-backend.onrender.com/api/order', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify(payload)
      })
      const data = await res.json()
      if (data.success) {
        toast.success(`Order #${data.order_no} submitted successfully!`)
        setForm({firstName:'',lastName:'',phone:'',email:'',street:'',city:'',province:'Punjab',postcode:'',product:PRODUCTS[0].value,unit_price:PRODUCTS[0].price,quantity:1,note:''})
      } else {
        toast.error(data.message || 'Something went wrong!')
      }
    } catch {
      toast.error('Cannot connect to server. Please try again!')
    }
    setLoading(false)
  }

  return (
    <section id="order" style={{padding:pad,backgroundColor:'rgba(16,16,122,0.02)',backgroundImage:'radial-gradient(circle, rgba(16,16,122,0.06) 1px, transparent 1px)',backgroundSize:'22px 22px',width:'100%'}}>

      <div style={{textAlign:'center',marginBottom:'48px'}}>
        <div style={{display:'inline-block',background:Y,color:B,fontSize:'0.62rem',fontWeight:700,letterSpacing:'3px',padding:'6px 16px',marginBottom:'14px',textTransform:'uppercase'}}>
          Place Your Order
        </div>
        <h2 style={{fontFamily:'Outfit',fontWeight:900,color:B,fontSize:isMobile?'2rem':'clamp(2rem,4vw,3rem)',marginBottom:'8px',letterSpacing:'-1px'}}>
          Order Now
        </h2>
        <p style={{fontFamily:'Noto Nastaliq Urdu',direction:'rtl',color:'#999',fontSize:'1rem'}}>
          ابھی آرڈر دیں — گھر بیٹھے ڈیلیوری پائیں
        </p>
      </div>

      <div style={{display:'grid',gridTemplateColumns:isMobile||isTablet?'1fr':'1.4fr 1fr',gap:'40px',alignItems:'start'}}>

        {/* Form */}
        <div style={{background:'#fff',padding:isMobile?'24px':'40px',border:'1px solid rgba(16,16,122,0.08)'}}>
          <h3 style={{fontFamily:'Outfit',fontWeight:800,color:B,fontSize:'1.2rem',marginBottom:'28px',letterSpacing:'-0.5px'}}>
            Billing Details
          </h3>

          <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr':'1fr 1fr',gap:'16px',marginBottom:'18px'}}>
            <div>
              <label style={lbl}>First Name *</label>
              <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="Muhammad" style={inp}
                     onFocus={e => e.target.style.borderColor=B} onBlur={e => e.target.style.borderColor='#ddd'} />
            </div>
            <div>
              <label style={lbl}>Last Name *</label>
              <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Ali" style={inp}
                     onFocus={e => e.target.style.borderColor=B} onBlur={e => e.target.style.borderColor='#ddd'} />
            </div>
          </div>

          <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr':'1fr 1fr',gap:'16px',marginBottom:'18px'}}>
            <div>
              <label style={lbl}>Phone Number *</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="03XX-XXXXXXX" style={inp}
                     onFocus={e => e.target.style.borderColor=B} onBlur={e => e.target.style.borderColor='#ddd'} />
            </div>
            <div>
              <label style={lbl}>Email (Optional)</label>
              <input name="email" value={form.email} onChange={handleChange} placeholder="email@example.com" style={inp}
                     onFocus={e => e.target.style.borderColor=B} onBlur={e => e.target.style.borderColor='#ddd'} />
            </div>
          </div>

          <div style={{marginBottom:'18px'}}>
            <label style={lbl}>Country / Region *</label>
            <input value="Pakistan" readOnly style={{...inp,background:'rgba(16,16,122,0.03)',color:'#aaa',cursor:'not-allowed'}} />
          </div>

          <div style={{marginBottom:'18px'}}>
            <label style={lbl}>Street Address *</label>
            <input name="street" value={form.street} onChange={handleChange} placeholder="House number and street name" style={inp}
                   onFocus={e => e.target.style.borderColor=B} onBlur={e => e.target.style.borderColor='#ddd'} />
          </div>

          <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr':'1fr 1fr',gap:'16px',marginBottom:'18px'}}>
            <div>
              <label style={lbl}>Town / City *</label>
              <input name="city" value={form.city} onChange={handleChange} placeholder="Lahore" style={inp}
                     onFocus={e => e.target.style.borderColor=B} onBlur={e => e.target.style.borderColor='#ddd'} />
            </div>
            <div>
              <label style={lbl}>Postcode / ZIP</label>
              <input name="postcode" value={form.postcode} onChange={handleChange} placeholder="54000" style={inp}
                     onFocus={e => e.target.style.borderColor=B} onBlur={e => e.target.style.borderColor='#ddd'} />
            </div>
          </div>

          <div style={{marginBottom:'18px'}}>
            <label style={lbl}>Province *</label>
            <select name="province" value={form.province} onChange={handleChange} style={{...inp,cursor:'pointer'}}>
              <option value="">Select province...</option>
              {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          <div style={{marginBottom:'18px'}}>
            <label style={lbl}>Select Product *</label>
            <select name="product" value={form.product} onChange={handleChange} style={{...inp,cursor:'pointer'}}>
              {PRODUCTS.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
            </select>
          </div>

          <div style={{marginBottom:'18px'}}>
            <label style={lbl}>Quantity *</label>
            <input name="quantity" type="number" min="1" value={form.quantity} onChange={handleChange} style={inp}
                   onFocus={e => e.target.style.borderColor=B} onBlur={e => e.target.style.borderColor='#ddd'} />
          </div>

          <div style={{marginBottom:'24px'}}>
            <label style={lbl}>Order Notes (Optional)</label>
            <textarea name="note" value={form.note} onChange={handleChange} rows={3}
                      placeholder="Any special request..." style={{...inp,resize:'none'}}
                      onFocus={e => e.target.style.borderColor=B} onBlur={e => e.target.style.borderColor='#ddd'} />
          </div>

          <button onClick={handleSubmit} disabled={loading}
                  style={{width:'100%',fontFamily:'Outfit',fontWeight:700,fontSize:'0.9rem',background:B,color:'#fff',padding:'16px',border:'none',cursor:'pointer',transition:'all 0.2s',opacity:loading?0.7:1,letterSpacing:'0.5px'}}
                  onMouseEnter={e => {e.currentTarget.style.background=Y; e.currentTarget.style.color=B}}
                  onMouseLeave={e => {e.currentTarget.style.background=B; e.currentTarget.style.color='#fff'}}>
            {loading ? 'Submitting...' : 'Submit Order'}
          </button>
        </div>

        {/* Summary + Steps */}
        <div style={{display:'flex',flexDirection:'column',gap:'20px'}}>
          <div style={{background:'#fff',padding:isMobile?'24px':'32px',border:'1px solid rgba(16,16,122,0.08)'}}>
            <h3 style={{fontFamily:'Outfit',fontWeight:800,color:B,fontSize:'1.1rem',marginBottom:'20px'}}>Order Summary</h3>
            <div style={{display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid #f0f0f0'}}>
              <span style={{fontFamily:'Outfit',fontSize:'0.85rem',color:'#666',fontWeight:500}}>Product Price</span>
              <span style={{fontFamily:'Outfit',fontWeight:700,color:B,fontSize:'0.85rem'}}>{subtotal>0?`Rs. ${subtotal.toLocaleString()}`:'Contact for Rates'}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid #f0f0f0'}}>
              <span style={{fontFamily:'Outfit',fontSize:'0.85rem',color:'#666',fontWeight:500}}>COD Charges</span>
              <span style={{fontFamily:'Outfit',fontWeight:700,color:B,fontSize:'0.85rem'}}>{cod>0?`Rs. ${cod}`:'—'}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',padding:'14px 0 0'}}>
              <span style={{fontFamily:'Outfit',fontWeight:700,color:B,fontSize:'1rem'}}>Total</span>
              <span style={{fontFamily:'Outfit',fontWeight:900,color:B,fontSize:'1.5rem',letterSpacing:'-1px'}}>{total>0?`Rs. ${total.toLocaleString()}`:'—'}</span>
            </div>
          </div>

          <div style={{background:'#fff',padding:isMobile?'24px':'32px',border:'1px solid rgba(16,16,122,0.08)'}}>
            <h3 style={{fontFamily:'Outfit',fontWeight:800,color:B,fontSize:'1.1rem',marginBottom:'20px'}}>How It Works</h3>
            {[
              {n:'1',t:'Fill the Form',         e:'Enter your billing details and select product.'},
              {n:'2',t:'Order Confirmed',        e:'We call you to confirm your order.'},
              {n:'3',t:'Dispatched in 24–48hrs', e:'Shipped via courier with tracking number.'},
              {n:'4',t:'Cash on Delivery',       e:'Pay at door: product price + Rs. 350 COD.'},
            ].map((s,i) => (
              <div key={i}
                   style={{display:'flex',gap:'14px',padding:'12px 0',borderBottom:i<3?'1px solid #f5f5f5':'none',alignItems:'flex-start',transition:'all 0.2s'}}
                   onMouseEnter={e => e.currentTarget.style.paddingLeft='6px'}
                   onMouseLeave={e => e.currentTarget.style.paddingLeft='0'}>
                <div style={{width:'32px',height:'32px',background:B,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,transition:'background 0.2s'}}
                     onMouseEnter={e => e.currentTarget.style.background=Y}
                     onMouseLeave={e => e.currentTarget.style.background=B}>
                  <span style={{fontFamily:'Outfit',fontWeight:800,color:Y,fontSize:'0.82rem'}}>{s.n}</span>
                </div>
                <div>
                  <div style={{fontFamily:'Outfit',fontWeight:700,color:B,fontSize:'0.88rem',marginBottom:'3px'}}>{s.t}</div>
                  <div style={{fontFamily:'Outfit',color:'#666',fontSize:'0.8rem',lineHeight:1.65,fontWeight:400}}>{s.e}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}