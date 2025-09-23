import skills from '../../../data/skills.json'
import Section from '../Section'

const SkillsPage = () => {
  return (
    <div>
      <div id="frontend-skills">
        <Section
          title={skills.frontend.title}
          functionsData={skills.frontend.functionsData}
          techIcons={skills.frontend.techIcons}
        />
      </div>
      <div id="backend-skills">
        <Section
          title={skills.backend.title}
          functionsData={skills.backend.functionsData}
          techIcons={skills.backend.techIcons}
        />
      </div>
    </div>
  )
}

export default SkillsPage
