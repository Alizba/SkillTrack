import { skills } from "../../utils/data/skills"
import ProgressBar from "../../components/ProgressBar/ProgressBar"

const LearningList = () => {
  return (
    <div>
      {skills.map(skill => {
        const progress =
          (skill.completedHours / skill.targetHours) * 100

        return (
          <div key={skill.id}>
            <h4>{skill.title}</h4>
            <ProgressBar value={progress} />
            <p>
              {skill.completedHours}/{skill.targetHours} hours
            </p>
          </div>
        )
      })}
    </div>
  )
}

export default LearningList
