import { useRef, useState } from "react";
import ResultModel from "./ResultModel";

export default function TimerChallenge({ title, targetTime }) {
  const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);
  let timer = useRef();
  const dialog = useRef();
  const timerIsActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;

  if (timeRemaining === 0) {
    clearInterval(timer.current);
    dialog.current.open();
  }

  function handleStart() {
    timer.current = setInterval(() => {
      setTimeRemaining((prevTimeRemaining) => prevTimeRemaining - 10);
    }, 10);
  }

  function handleStop() {
    dialog.current.open();
    clearInterval(timer.current);
  }
console.log(dialog);

  function handleReset() {
    setTimeRemaining(targetTime * 1000);
  }

  return (
    <section className="challenge">
      <h2>{title}</h2>
      {/* If timer expired show that paragraph */}

      <ResultModel
        targetTime={targetTime}
        remainingTime={timeRemaining}
        ref={dialog}
        reset={handleReset}
      />

      {/* Challenge time */}
      <div className="challenge-time">
        {targetTime} second{targetTime > 1 && "s"}
      </div>
      {/* Button to start and stop challenge */}
      <div>
        <button onClick={timerIsActive ? handleStop : handleStart}>
          {timerIsActive ? "Stop" : "Start"} Challenge
        </button>
      </div>
      {/* Add active class if the time is running */}
      <p className={timerIsActive ? "active" : null}>
        {timerIsActive ? "Timer is running..." : "Timer inactive"}
      </p>
    </section>
  );
}
