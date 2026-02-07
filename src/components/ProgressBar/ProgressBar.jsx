const ProgressBar = ({ value }) => {
  return (
    <div className="h-2 bg-gray-200 rounded-lg overflow-hidden">
      <div className="h-full bg-indigo-600 transition-[width] duration-300 ease-in-out"
        style={{
          width: `${value}%`,
        }}
      />
    </div>
  )
}

export default ProgressBar