import { skills } from "../../utils/data/skills"
import ProgressBar from "../../components/ProgressBar/ProgressBar"

const LearningList = () => {

  return (
    <section className="grid gap-16">
      {skills.map(skill => {

        
        const progress = Math.round(
          (skill.completeHours / skill.targetedHours) * 100)

        return (
          <div className="bg-gray-100 p-16 rounded-2xl" key={skill.id}>
            <h4>{skill.title}</h4>
            <p>{skill.description}</p>

            <div className="flex text-2xl mb-2 justify-between">
              <span>
                {skill.completeHours} / {skill.targetedHours} hrs
              </span>

              <span>
                {progress}%
              </span>
            </div>

            <ProgressBar value={progress} />

          </div>
        )

      })}
    </section>
  )
}

export default LearningList
