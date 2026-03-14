import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Button } from './components/ui/Button'
import { Card } from './components/vibe/Card'
import { Input } from './components/vibe/Input'
import { Navbar } from './components/ui/Navbar'
import { ProjectCard } from './components/ui/ProjectCard'
import { SkillBadge } from './components/ui/SkillBadge'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-background-light pt-[90px]">
      <Navbar />

      <section className="max-w-4xl mx-auto py-section space-y-section px-6">
        {/* Intro Section */}
        <Card className="flex flex-col items-center text-center gap-container">
          <div className="hero flex gap-4">
            <img src={heroImg} className="base" width="170" height="179" alt="" />
            <img src={reactLogo} className="framework h-12" alt="React logo" />
            <img src={viteLogo} className="vite h-12" alt="Vite logo" />
          </div>
          
          <div className="space-y-4">
            <h1 className="text-h2 font-bold text-text-primary uppercase tracking-tight">
              Antigravity Design
            </h1>
            <div className="flex justify-center gap-2">
              <SkillBadge>REACT</SkillBadge>
              <SkillBadge>TYPESCRIPT</SkillBadge>
              <SkillBadge>VITE</SkillBadge>
            </div>
            <p className="text-body text-text-secondary max-w-xl mx-auto">
              Synchronized with Google Stitch symbols and design tokens for a premium portfolio experience.
            </p>
          </div>

          <div className="flex gap-4">
            <Button onClick={() => setCount((count) => count + 1)}>
              Explore Project ({count})
            </Button>
          </div>
        </Card>

        {/* Projects Section */}
        <div id="projects" className="space-y-container">
          <h2 className="text-h2 font-bold text-text-primary uppercase tracking-widest text-center">
            Recent Work
          </h2>
          <ProjectCard 
            category="WEB APPLICATION"
            title="Antigravity Workspace"
            description="A premium coding environment built with speed and aesthetics in mind, powered by the latest AI technologies."
            tags={['React', 'Vite', 'PostCSS']}
          />
        </div>

        {/* Specification Card */}
        <Card className="space-y-10">
          <h2 className="text-h3 font-bold text-text-primary underline decoration-primary uppercase tracking-wide">
            Design Specifications
          </h2>
          <Input label="STITCH PROJECT ID" value="5570987472158621402" readOnly />
          <div className="flex justify-end">
            <Button variant="secondary" onClick={() => setCount(0)}>Reset Counter</Button>
          </div>
        </Card>
      </section>

      <div className="ticks"></div>
      <section id="spacer" className="h-40"></section>
    </div>
  )
}

export default App
