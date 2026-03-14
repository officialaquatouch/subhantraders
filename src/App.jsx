import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Products from './components/Products'
import WhyUs from './components/WhyUs'
import OrderForm from './components/OrderForm'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppBtn from './components/WhatsAppBtn'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Ticker />
      <Products />
      <WhyUs />
      <OrderForm />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppBtn />
    </div>
  )
}