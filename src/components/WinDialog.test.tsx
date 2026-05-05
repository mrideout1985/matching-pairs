import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { WinDialog } from "./WinDialog";

describe("WinDialog", () => {
  it("renders with open attribute when open is true", () => {
    render(<WinDialog open={true} reset={() => {}} />);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("open");
    expect(screen.getByText("You Win!")).toBeInTheDocument();
  });

  it("does not have open attribute when open is false", () => {
    render(<WinDialog open={false} reset={() => {}} />);
    const dialog = document.querySelector("dialog");
    expect(dialog).not.toHaveAttribute("open");
  });

  it("calls reset when Play Again is clicked", async () => {
    const user = userEvent.setup();
    const reset = vi.fn();
    render(<WinDialog open={true} reset={reset} />);

    await user.click(screen.getByText("Play Again"));
    expect(reset).toHaveBeenCalledOnce();
  });
});
