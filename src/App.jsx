import About from './components/About'
import Clinics from './components/Clinics'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Header from './components/Header'
import Hero from './components/Hero'
import TrustSection from './components/TrustSection'
import Treatments from './components/Treatments'
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <TrustSection />
        <Treatments />
        <Clinics />
        <Gallery />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  )
}

export default App
