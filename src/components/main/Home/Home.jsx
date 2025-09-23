import { Button, Center, Group, Image, Stack } from '@mantine/core'
import './Home.css'
import logoFuturista from '../../../assets/logofuturista.svg'
import TranslatableText from '../../common/TranslatableText'

const Principal = () => {
  const scrollToSection = sectionId => {
    const targetElement = document.getElementById(sectionId)
    const navbar = document.querySelector('.navbar__container')

    if (targetElement && navbar) {
      const navbarHeight = navbar.offsetHeight
      const targetPosition = targetElement.offsetTop - navbarHeight

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      })
    }
  }
  return (
    <Center h="100vh" className="principal__container">
      <Group
        justify="space-between"
        align="center"
        w="100%"
        maw="1200px"
        className="principal__layout"
      >
        <div className="hero-visual">
          <div className="hero-ring">
            <div className="hero-ring__inner">
              <Image
                src={logoFuturista}
                alt="Logo Futurista"
                className="hero-image"
              />
            </div>
          </div>
        </div>
        <Stack align="flex-start" justify="center" gap="md" maw="500px">
          <TranslatableText 
            className="hero-subtitle" 
            translationKey="home-subtitle"
            as="div"
          >
            Est. Ingeniero de Software
          </TranslatableText>
          <h1 className="hero-title">Emiliano Meza</h1>
          <TranslatableText 
            className="hero-description" 
            translationKey="home-description"
            as="p"
          >
            Estudiante de Ingeniería en Software, apasionado por la tecnología,
            el desarrollo web y la creación de soluciones que combinan lógica,
            creatividad y funcionalidad. Este espacio refleja mi aprendizaje,
            proyectos y la manera en que transformo ideas en código.
          </TranslatableText>
          <Group justify="center">
            <Button
              variant="default"
              size="xl"
              onClick={() => scrollToSection('portafolio')}
            >
              <TranslatableText translationKey="button-portfolio">
                Portafolio
              </TranslatableText>
            </Button>
            <Button
              variant="light"
              color="indigo"
              size="xl"
              onClick={() => scrollToSection('contacto')}
            >
              <TranslatableText translationKey="button-contact">
                Contacto
              </TranslatableText>
            </Button>
          </Group>
        </Stack>
      </Group>
    </Center>
  )
}

export default Principal
