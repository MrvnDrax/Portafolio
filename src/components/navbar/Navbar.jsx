import { Anchor, Group, Button, Tooltip } from '@mantine/core'
import { useRef, useEffect } from 'react'
import { IconLanguage, IconLanguageHiragana } from '@tabler/icons-react'
import { useTranslation } from '../../context/TranslationContext'
import TranslatableText from '../common/TranslatableText'
import './Navbar.css'

const Navbar = () => {
  const navbarRef = useRef(null)
  const { isTranslating, toggleTranslation } = useTranslation()

  const scrollToSection = sectionId => {
    const targetElement = document.getElementById(sectionId)
    const navbar = navbarRef.current

    if (targetElement && navbar) {
      const navbarHeight = navbar.offsetHeight
      const targetPosition = targetElement.offsetTop - navbarHeight

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      })
    }
  }

  const downloadCV = () => {
    const cvPath = '/curriculum/curriculum_EmilianoMeza.pdf'
    const link = document.createElement('a')
    link.href = cvPath
    link.download = 'CV_EmilianoMeza.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="navbar__container" ref={navbarRef}>
      <Group justify="space-between" p="md">
        <Group gap="xs" align="center">
          <div 
            className="logo-text" 
            onClick={downloadCV}
            style={{ cursor: 'pointer' }}
            title="Descargar CV"
          >
            <span className="logo-dev">Dev</span>Meza
          </div>
        </Group>
        <Group gap="xl">
          <Anchor
            underline="never"
            c="white"
            onClick={() => scrollToSection('inicio')}
            style={{ cursor: 'pointer' }}
          >
            <TranslatableText translationKey="nav-home">
              Inicio
            </TranslatableText>
          </Anchor>
          <Anchor
            underline="never"
            c="white"
            onClick={() => scrollToSection('frontend-skills')}
            style={{ cursor: 'pointer' }}
          >
            <TranslatableText translationKey="nav-frontend">
              Front-end Skills
            </TranslatableText>
          </Anchor>
          <Anchor
            underline="never"
            c="white"
            onClick={() => scrollToSection('backend-skills')}
            style={{ cursor: 'pointer' }}
          >
            <TranslatableText translationKey="nav-backend">
              Back-end Skills
            </TranslatableText>
          </Anchor>
          <Anchor
            underline="never"
            c="white"
            onClick={() => scrollToSection('portafolio')}
            style={{ cursor: 'pointer' }}
          >
            <TranslatableText translationKey="nav-portfolio">
              Portafolio
            </TranslatableText>
          </Anchor>
          <Anchor
            underline="never"
            c="white"
            onClick={() => scrollToSection('contacto')}
            style={{ cursor: 'pointer' }}
          >
            <TranslatableText translationKey="nav-contact">
              Contacto
            </TranslatableText>
          </Anchor>
            <Button
              variant={isTranslating ? 'filled' : 'subtle'}
              color={isTranslating ? 'blue' : 'gray'}
              size="sm"
              onClick={toggleTranslation}
              leftSection={
                isTranslating ? (
                  <IconLanguageHiragana size={16} />
                ) : (
                  <IconLanguage size={16} />
                )
              }
              className="translation-toggle"
            >
              {isTranslating ? 'EN' : 'ES'}
            </Button>
        </Group>
      </Group>
    </div>
  )
}

export default Navbar
