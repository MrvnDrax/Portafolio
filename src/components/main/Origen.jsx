import Home from './Home/Home'
import SkillsPage from './skills/SkillsPage'
import TranslatableText from '../common/TranslatableText'

const Origen = () => {
  return (
    <div>
      <div id="inicio">
        <Home />
      </div>
      <div id="skills">
        <SkillsPage />
      </div>
      <div id="portafolio">
        <div
          style={{
            height: '100vh',
            background: '#2a2a2a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
          }}
        >
          <TranslatableText translationKey="portfolio-coming-soon" as="h2">
            Portfolio Section (Coming Soon)
          </TranslatableText>
        </div>
      </div>
      <div id="contacto">
        <div
          style={{
            height: '100vh',
            background: '#1a1a1a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
          }}
        >
          <TranslatableText translationKey="contact-coming-soon" as="h2">
            Contact Section (Coming Soon)
          </TranslatableText>
        </div>
      </div>
    </div>
  )
}

export default Origen
