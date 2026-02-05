import React from 'react'
import { skills } from '../../utils/data/skills'

const DashboardStats = () => {
    const totalSkills = skills.length;
   const totalHours = skills.reduce((acc,s) => acc + s.completeHours)
  return (
    <div>
        <p>Total Skills: {totalSkills}</p>
        <p>Total Hours: {totalHours}</p>
    </div>
  )
}

export default DashboardStats