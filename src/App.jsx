import Combs from './components/Combs.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
import Gallery from './components/Gallery.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Faq />
        <Combs />
      </main>
      <Footer />
    </>
  )
}
