import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Card } from "./Card";

describe("Card", () => {
  it("shows '?' when not flipped", () => {
    render(<Card emoji="🐶" flipped={false} onClick={() => {}} />);
    expect(screen.getByText("?")).toBeInTheDocument();
  });

  it("shows the emoji when flipped", () => {
    render(<Card emoji="🐶" flipped={true} onClick={() => {}} />);
    expect(screen.getByText("🐶")).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Card emoji="🐶" flipped={false} onClick={onClick} />);

    await user.click(screen.getByText("?"));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
