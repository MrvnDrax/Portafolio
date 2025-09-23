import { Anchor, Group } from '@mantine/core'
import './Footer.css'

const Footer = () => {
  return (
    <div className="footer__container">
      <Group justify="space-between" p="sm">
        <Group>
          <Anchor c="white" underline="never" href="https://www.linkedin.com/in/emiliano-meza-ochoa-08968a305/" target="_blank">
            LinkedIn
          </Anchor>
          <Anchor c="white" underline="never" href="https://github.com/MrvnDrax" target="_blank">
            GitHub
          </Anchor>
          <Anchor
            c="white"
            underline="never"
            href="https://www.instagram.com/emilianomeza.id/"
            target="_blank"
          >
            Instagram
          </Anchor>
        </Group>
        <div>© 2025 Emiliano Meza</div>
      </Group>
    </div>
  )
}

export default Footer
