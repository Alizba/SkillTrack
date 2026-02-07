import { logsData } from '../../utils/data/logs'

const LogList = () => {
  return (
    <div className='flex flex-col gap-1'>
        {logsData.map(log => (
            <div key={log.id} className='bg-gray-200 p-7 rounded-2xl m-2'>
                <div>
                    <h4 className='m-0'>{log.title}</h4>
                    <small className='opacity-60'>{log.date}</small>
                </div>

                <div>
                    <strong>{log.duration} hrs</strong>
                </div>
                <p>{log.notes}</p>
            </div>
        ))}
    </div>
  )
}

export default LogList