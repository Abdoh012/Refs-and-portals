import { useRef, useState } from "react";

export default function Player() {
  const playerNameRef = useRef();
  const [playerName, setPlayerName] = useState("");
  function handleClick() {
    // Current => Always an object that contains element methods and properties
    setPlayerName(playerNameRef.current.value);
  }
  return (
    <section id="player">
      <h2>Welcome {playerName === "" ? "unknown entity" : playerName}</h2>
      <p>
        <input
          type="text"
          ref={playerNameRef} // To connect the ref to this element which allow us to access all element methods and properties
        />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
