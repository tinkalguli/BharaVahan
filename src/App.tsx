import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Fleet } from './components/Fleet'
import { HowItWorks } from './components/HowItWorks'
import { InquiryForm } from './components/InquiryForm'
import { Reviews } from './components/Reviews'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'
import { WhatsAppButton } from './components/WhatsAppButton'
import { Seo } from './components/Seo'

function App() {
  return (
    <>
      <Seo />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Fleet />
        <HowItWorks />
        <InquiryForm />
        <Reviews />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App