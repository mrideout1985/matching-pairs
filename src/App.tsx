import { useRef, useState } from "react";
import { Card } from "./components/Card";
import { WinDialog } from "./components/WinDialog";
import "./App.css";

const emojis = ["🐶", "🐱", "🐸", "🦊", "🐻", "🐼", "🐨", "🦁", "🐯", "🐮"];

function createCards() {
  return emojis
    .flatMap((emoji, i) => [
      { flipped: false, emoji, id: i * 2 },
      { flipped: false, emoji, id: i * 2 + 1 },
    ])
    .sort(() => Math.random() - 0.5);
}

function App() {
  const [cards, setCards] = useState(createCards);
  const flippedRef = useRef<number[]>([]);

  const handleCardFlip = (id: number) => {
    if (flippedRef.current.length >= 2) return;
    if (flippedRef.current.includes(id)) return;
    if (cards.find((card) => card.id === id)?.flipped) return;

    flippedRef.current = [...flippedRef.current, id];

    setCards((prev) =>
      prev.map((card) =>
        card.id === id ? { ...card, flipped: true } : card,
      ),
    );

    if (flippedRef.current.length === 2) {
      const [firstId, secondId] = flippedRef.current;

      setCards((prev) => {
        const firstCard = prev.find((card) => card.id === firstId);
        const secondCard = prev.find((card) => card.id === secondId);

        if (firstCard && secondCard && firstCard.emoji === secondCard.emoji) {
          flippedRef.current = [];
          return prev.map((card) =>
            card.id === firstId || card.id === secondId
              ? { ...card, flipped: true }
              : card,
          );
        }

        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              card.id === firstId || card.id === secondId
                ? { ...card, flipped: false }
                : card,
            ),
          );
          flippedRef.current = [];
        }, 1000);

        return prev;
      });
    }
  };

  return (
    <div className="game">
      <WinDialog
        open={cards.every((card) => card.flipped)}
        reset={() => setCards(createCards())}
      />
      <div className="game__container">
        <h1 className="game__title">Matching Pairs</h1>
        <div className="game__grid">
          {cards.map((card) => (
            <Card
              key={card.id}
              emoji={card.emoji}
              flipped={card.flipped}
              onClick={() => handleCardFlip(card.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
