import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Hackathons } from './components/Hackathons'
import { Achievements } from './components/Achievements'
import { Contact } from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-navy">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Hackathons />
        <Achievements />
      </main>

      <Contact />
    </div>
  )
}
