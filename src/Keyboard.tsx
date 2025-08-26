const KEYS = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["z", "x", "c", "v", "b", "n", "m"]
]

type KeyboardProps = {
  disabled?: boolean
  activeLetters: string[]
  inactiveLetters: string[]
  addGuessedLetter: (letter: string) => void
}

export function Keyboard({
  activeLetters,
  inactiveLetters,
  addGuessedLetter,
  disabled = false,
}: KeyboardProps) {
  const renderKey = (key: string) => {
    const isActive = activeLetters.includes(key)
    const isInactive = inactiveLetters.includes(key)
    
    let backgroundColor = "#ecf0f1"
    let color = "#2c3e50"
    let borderColor = "#bdc3c7"
    
    if (isActive) {
      backgroundColor = "#27ae60"
      color = "white"
      borderColor = "#27ae60"
    } else if (isInactive) {
      backgroundColor = "#e74c3c"
      color = "white"
      borderColor = "#e74c3c"
    }
    
    return (
      <button
        key={key}
        onClick={() => addGuessedLetter(key)}
        disabled={isInactive || isActive || disabled}
        style={{
          width: "50px",
          height: "50px",
          border: `2px solid ${borderColor}`,
          borderRadius: "8px",
          fontSize: "1.2rem",
          fontWeight: "bold",
          textTransform: "uppercase",
          cursor: disabled || isInactive || isActive ? "default" : "pointer",
          fontFamily: "Arial, sans-serif",
          backgroundColor,
          color,
          margin: "2px",
        }}
      >
        {key}
      </button>
    )
  }

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      alignItems: "center",
      padding: "20px",
      backgroundColor: "#ffffff",
      borderRadius: "10px",
      border: "2px solid #dee2e6",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    }}>
      {KEYS.map((row, rowIndex) => (
        <div key={rowIndex} style={{ display: "flex", gap: "4px" }}>
          {row.map(renderKey)}
        </div>
      ))}
    </div>
  )
}