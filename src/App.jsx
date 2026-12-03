import Combs from './components/Combs.jsx'
import Footer from './components/Footer.jsx'
import Gallery from './components/Gallery.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Hours from './components/Hours.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Hours />
        <Gallery />
        <Combs />
      </main>
      <Footer />
    </>
  )
}
