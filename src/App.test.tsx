import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

// Seed Math.random for deterministic card layout in tests
function seedRandom() {
  let seed = 42;
  const original = Math.random;
  Math.random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  return () => {
    Math.random = original;
  };
}

describe("App", () => {
  it("renders the title", () => {
    render(<App />);
    expect(screen.getByText("Matching Pairs")).toBeInTheDocument();
  });

  it("renders 20 cards", () => {
    render(<App />);
    const grid = document.querySelector(".game__grid")!;
    expect(grid.children).toHaveLength(20);
  });

  it("all cards start face-down showing '?'", () => {
    render(<App />);
    const questionMarks = screen.getAllByText("?");
    expect(questionMarks).toHaveLength(20);
  });

  it("flips a card when clicked", async () => {
    const user = userEvent.setup();
    render(<App />);

    const cards = screen.getAllByText("?");
    await user.click(cards[0]);

    expect(screen.getAllByText("?")).toHaveLength(19);
  });

  it("flips non-matching cards back after a delay", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup();
    const restore = seedRandom();
    render(<App />);

    const grid = document.querySelector(".game__grid")!;
    const cardElements = Array.from(grid.children) as HTMLElement[];

    // Click first card
    await user.click(cardElements[0]);
    const firstEmoji = cardElements[0].textContent;

    // Find a card with a different emoji
    let mismatchIndex = -1;
    for (let i = 1; i < cardElements.length; i++) {
      // Peek: click to reveal, check if different
      await user.click(cardElements[i]);
      if (cardElements[i].textContent !== firstEmoji) {
        mismatchIndex = i;
        break;
      }
      // It matched — both stay flipped, so we need to pick a new first card
      // This won't happen with our seeded random unless first two are a pair
      await vi.advanceTimersByTimeAsync(300);
    }

    expect(mismatchIndex).toBeGreaterThan(0);

    // After the timeout, both should flip back
    await act(async () => {
      await vi.advanceTimersByTimeAsync(300);
    });

    expect(cardElements[0].textContent).toBe("?");
    expect(cardElements[mismatchIndex].textContent).toBe("?");

    vi.useRealTimers();
    restore();
  });

  it("keeps matching cards flipped", async () => {
    const user = userEvent.setup();
    const restore = seedRandom();
    render(<App />);

    const grid = document.querySelector(".game__grid")!;
    const cardElements = Array.from(grid.children) as HTMLElement[];

    // Click first card to reveal it
    await user.click(cardElements[0]);
    const firstEmoji = cardElements[0].textContent;

    // Find its match by trying each other card
    for (let i = 1; i < cardElements.length; i++) {
      await user.click(cardElements[i]);
      const secondEmoji = cardElements[i].textContent;

      if (secondEmoji === firstEmoji) {
        // Match found — both should stay flipped
        expect(cardElements[0].textContent).toBe(firstEmoji);
        expect(cardElements[i].textContent).toBe(firstEmoji);
        restore();
        return;
      }

      // Mismatch — wait for flip-back, then re-click the first card
      await vi.waitFor(
        () => {
          expect(cardElements[0].textContent).toBe("?");
        },
        { timeout: 500 },
      );

      await user.click(cardElements[0]);
    }

    restore();
  });
});
