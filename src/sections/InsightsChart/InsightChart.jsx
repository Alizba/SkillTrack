import { BarChart,Bar,XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import {logsData} from '../../utils/data/logs'

const InsightChart = () => {
    const categoryData = Object.values(
        logsData.reduce((acc, log) => {
            acc[log.category] = acc[log.category] || {
                category : log.category,
                hours: 0
            }
            acc[log.category].hours += log.duration
            return acc
        }, {})
    )

    const totalHours = logsData.reduce(
        (sum, log) => sum + log.duration,
        0
    )

  return (
    <div style={{width: '100%', height: 300}}>
        <h4>Hours by Category</h4>
        <p>Total Learning Hours: <strong>{totalHours}</strong> </p>
        <ResponsiveContainer>
            <BarChart data={categoryData}>
                <XAxis dataKey="category"/>
                <YAxis/>
                <Tooltip/>
                <Bar dataKey="hours"/>
            </BarChart>
        </ResponsiveContainer>
    </div>
  )
}

export default InsightChart