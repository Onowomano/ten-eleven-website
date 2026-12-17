import Combs from './components/Combs.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
import Gallery from './components/Gallery.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Location from './components/Location.jsx'
import Reviews from './components/Reviews.jsx'
import Services from './components/Services.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        {/* Booking section (components/Booking.jsx) is hidden for now. */}
        <Faq />
        <Reviews />
        <Location />
        <Combs />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
