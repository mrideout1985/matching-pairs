export const WinDialog = ({
  open,
  reset,
}: {
  open: boolean;
  reset: () => void;
}) => (
  <dialog open={open} className="win-dialog">
    <div className="win-dialog__content">
      <h1>You Win!</h1>
      <button onClick={reset}>Play Again</button>
    </div>
  </dialog>
);
