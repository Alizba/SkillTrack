const ProgressBar = ({ value }) => {
  return (
    <div style={{ background: "#eee", height: "8px" }}>
      <div
        style={{
          width: `${value}%`,
          height: "100%",
          background: "#4f46e5"
        }}
      />
    </div>
  )
}

export default ProgressBar
