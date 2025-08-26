type HangmanWordProps = {
  guessedLetters: string[]
  wordToGuess: string
  reveal?: boolean
}

export function HangmanWord({
  guessedLetters,
  wordToGuess,
  reveal = false,
}: HangmanWordProps) {
  return (
    <div
      style={{
        display: "flex",
        gap: "0.8rem",
        fontSize: "2.5rem",
        fontWeight: "bold",
        textTransform: "uppercase",
        fontFamily: "Georgia, serif",
        color: "#2c3e50",
        justifyContent: "center",
      }}
    >
      {wordToGuess.split("").map((letter, index) => (
        <span 
          key={index}
          style={{ 
            borderBottom: "3px solid #34495e",
            minWidth: "40px",
            textAlign: "center",
            paddingBottom: "3px",
          }}
        >
          <span
            style={{
              visibility:
                guessedLetters.includes(letter) || reveal
                  ? "visible"
                  : "hidden",
              color:
                !guessedLetters.includes(letter) && reveal ? "#e74c3c" : "#2c3e50",
            }}
          >
            {letter}
          </span>
        </span>
      ))}
    </div>
  )
}