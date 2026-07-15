import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Gallery from './components/Gallery'
import ModelCard from './components/ModelCard'
import QuoteSection from './components/QuoteSection'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      {/* Custom gold cursor (desktop only — hidden on touch devices via CSS) */}
      <CustomCursor />

      {/* Fixed top navigation */}
      <Navbar />

      {/* Page sections */}
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Gallery />
        <QuoteSection />
        <ModelCard />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
