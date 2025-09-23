import { Image, Stack, Box, Tooltip } from '@mantine/core'
import {
  IconPencil,
  IconCode,
  IconBrandReact,
  IconBrandPython,
  IconDatabase,
  IconApi,
} from '@tabler/icons-react'
import './Section.css'

const iconMap = {
  ui: IconPencil,
  html: IconCode,
  react: IconBrandReact,
  python: IconBrandPython,
  database: IconDatabase,
  api: IconApi,
}

const FunctionCard = ({ datas }) => (
  <Stack gap="lg">
    <h3 className="function-card-title">Funciones</h3>
    <Stack gap="lg">
      {datas.map((data, i) => {
        const IconComponent = iconMap[data.icon] || IconCode
        return (
          <div key={i} className="function-item">
            <div className="function-icon-container">
              <IconComponent size={28} color="white" />
            </div>
            <div className="function-content">
              <h4 className="function-subtitle">{data.subtitle}</h4>
              <p className="function-description">{data.description}</p>
            </div>
          </div>
        )
      })}
    </Stack>
  </Stack>
)

const TechStack = ({ icons }) => (
  <Stack gap="lg">
    <h3 className="tech-stack-title">Tech Stack</h3>
    <div className="tech-stack-grid">
      {icons.map((icon, i) => (
        <Tooltip key={i} label={icon.tooltip} withArrow position="top">
          <div className="tech-icon-container">
            <Image src={icon.src} className="tech-icon" alt={icon.tooltip} />
          </div>
        </Tooltip>
      ))}
    </div>
  </Stack>
)

const Section = ({ title, functionsData, techIcons }) => {
  return (
    <div className="section">
      <h2 className="section-title">{title}</h2>
      <div className="section-content">
        <div className="functions-container">
          <FunctionCard datas={functionsData} />
        </div>
        <div className="tech-stack-container">
          <TechStack icons={techIcons} />
        </div>
      </div>
    </div>
  )
}

export default Section
