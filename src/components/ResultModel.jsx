import { useImperativeHandle, useRef } from "react";

export default function ResultModel({ remainingTime, targetTime, ref, reset }) {
  const dialog = useRef();
  const formattedRemainingTime = (remainingTime / 1000).toFixed(2);
  const score = Math.round((1 - remainingTime / (targetTime * 1000)) * 100);
  useImperativeHandle(ref, () => {
    // Functions that will return to ref
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });
  
  return (
    <dialog className="result-modal" ref={dialog}>
      <h2>
        {remainingTime > 0 ? `Your score: ${score}` : `You lost`}
      </h2>
      <p>
        The target time was <strong>{targetTime} seconds.</strong>
      </p>
      <p>
        You stopped the timer with{" "}
        <strong>{formattedRemainingTime} seconds left.</strong>
      </p>
      <form method="dialog">
        <button onClick={reset}>Close</button>
      </form>
    </dialog>
  );
}
