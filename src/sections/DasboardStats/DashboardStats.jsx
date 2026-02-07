import React from 'react'
import { skills } from '../../utils/data/skills'


const DashboardStats = () => {
    const totalSkills = skills.length;

   const totalHours = skills.reduce(
    (sum ,skill) => sum  + skill.completeHours,
  0
)

const weeklyGoal = 20
const progress = Math.round((totalHours/weeklyGoal) * 100)

  return (
    <div className="p-6">
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-200 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-800">{totalSkills}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Skills Tracked</p>
          </div>
          <div className="bg-white dark:bg-gray-200 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-800">{totalHours}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Focus Time</p>
          </div>
          <div className="bg-white dark:bg-gray-200 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-800">3 days</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Current Streak</p>
          </div>
          <div className="bg-white dark:bg-gray-200 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-800">{progress}%</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Weekly Goals</p>
          </div>
        </section>
    </div>
  )
}

export default DashboardStats