import { useCallback, useEffect, useState } from "react"
import { HangmanDrawing } from "./HangmanDrawing"
import { HangmanWord } from "./HangmanWord"
import { Keyboard } from "./Keyboard"
import words from "./wordList.json"

function getWord() {
  return words[Math.floor(Math.random() * words.length)]
}

function App() {
  const [wordToGuess, setWordToGuess] = useState(getWord)
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])

  const incorrectLetters = guessedLetters.filter(
    letter => !wordToGuess.includes(letter)
  )

  const isLoser = incorrectLetters.length >= 6
  const isWinner = wordToGuess
    .split("")
    .every(letter => guessedLetters.includes(letter))

  const addGuessedLetter = useCallback(
    (letter: string) => {
      if (guessedLetters.includes(letter) || isLoser || isWinner) return

      setGuessedLetters(currentLetters => [...currentLetters, letter])
    },
    [guessedLetters, isWinner, isLoser]
  )

  const resetGame = () => {
    setGuessedLetters([])
    setWordToGuess(getWord())
  }

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key
      if (!key.match(/^[a-z]$/)) return

      e.preventDefault()
      addGuessedLetter(key)
    }

    document.addEventListener("keypress", handler)

    return () => {
      document.removeEventListener("keypress", handler)
    }
  }, [addGuessedLetter])

  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: "#f8f9fa",
        padding: "10px",
        fontFamily: "Arial, sans-serif",
        overflow: "auto",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          margin: "0 auto",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h1 style={{
          fontSize: "2rem",
          fontWeight: "bold",
          color: "#2c3e50",
          textAlign: "center",
          margin: "5px 0",
          fontFamily: "Georgia, serif",
          letterSpacing: "2px",
        }}>
          HANGMAN
        </h1>

        <div style={{
          fontSize: "1.2rem",
          textAlign: "center",
          fontWeight: "600",
          color: "#34495e",
          height: "40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          padding: "10px 20px",
          borderRadius: "8px",
          border: "2px solid #dee2e6",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}>
          {isWinner && "🎉 Congratulations! You won!"}
          {isLoser && "💀 Game Over! The word was: " + wordToGuess.toUpperCase()}
          {!isWinner && !isLoser && `Incorrect guesses: ${incorrectLetters.length}/6`}
        </div>

        <div style={{
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          padding: "20px",
          border: "2px solid #dee2e6",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}>
          <HangmanDrawing numberOfGuesses={incorrectLetters.length} />
        </div>

        <div style={{
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          padding: "15px",
          border: "2px solid #dee2e6",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          minWidth: "300px",
          textAlign: "center",
        }}>
          <HangmanWord
            reveal={isLoser}
            guessedLetters={guessedLetters}
            wordToGuess={wordToGuess}
          />
        </div>

        <div style={{ alignSelf: "stretch" }}>
          <Keyboard
            disabled={isWinner || isLoser}
            activeLetters={guessedLetters.filter(letter =>
              wordToGuess.includes(letter)
            )}
            inactiveLetters={incorrectLetters}
            addGuessedLetter={addGuessedLetter}
          />
        </div>

        {(isWinner || isLoser) && (
          <button
            onClick={resetGame}
            style={{
              fontSize: "1.2rem",
              fontWeight: "bold",
              padding: "12px 30px",
              backgroundColor: "#3498db",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontFamily: "Arial, sans-serif",
              boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
            }}
          >
            Play Again
          </button>
        )}

        <div style={{
          textAlign: "center",
          color: "#7f8c8d",
          fontSize: "1rem",
          marginTop: "10px",
        }}>
          You can use your keyboard to play
        </div>
      </div>
    </div>
  )
}

export default App