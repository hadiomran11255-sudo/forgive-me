import React, { useMemo, useState } from "react";

const EMOJI_COUNT = 18;

export default function App() {
  const [message, setMessage] = useState("");
  const [noPos, setNoPos] = useState({ top: "60%", left: "45%" });
  const [noDisabled, setNoDisabled] = useState(false);

  // Make some floating emojis once
  const emojis = useMemo(() => {
    return Array.from({ length: EMOJI_COUNT }).map(() => ({
      char: Math.random() > 0.5 ? "🌸" : "💖",
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: 2 + Math.random() * 3,
      delay: Math.random() * 2,
    }));
  }, []);

  const moveNo = () => {
    setNoDisabled(true);
    const randomTop = 10 + Math.floor(Math.random() * 80);  // 10–90%
    const randomLeft = 10 + Math.floor(Math.random() * 80); // 10–90%
    setNoPos({ top: `${randomTop}%`, left: `${randomLeft}%` });

    // Re-enable after a short moment
    setTimeout(() => setNoDisabled(false), 600);
  };

  return (
    <div className="page">
      {/* floating background */}
      <div className="float-layer" aria-hidden>
        {emojis.map((e, i) => (
          <div
            key={i}
            className="emoji"
            style={{
              top: e.top,
              left: e.left,
              animationDuration: `${e.duration}s`,
              animationDelay: `${e.delay}s`,
            }}
          >
            {e.char}
          </div>
        ))}
      </div>

      {/* content */}
      <div className="card">
        <h1 className="title">May you forgive me?</h1>

        <div className="buttons">
          <button
            className="btn yes"
            onClick={() =>
              setMessage("💌 Thank you! I’m truly sorry — I’ll do better, always. ❤️")
            }
          >
            Yes 💕
          </button>

          <button
            className="btn no"
            onClick={moveNo}
            disabled={noDisabled}
            style={{ top: noPos.top, left: noPos.left }}
          >
            No 💔
          </button>
        </div>

        {message && <p className="note">{message}</p>}
      </div>
    </div>
  );
}
