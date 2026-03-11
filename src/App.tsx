import { useState, useEffect, useRef } from "react";

const DEFAULT_2K_TIME = 470;

function formatSeconds(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function calculateSplits(totalTime: number) {
  const avg500 = totalTime / 4;
  return {
    first: avg500 * 1.02,
    middle1: avg500,
    middle2: avg500 * 0.99,
    last: avg500 * 0.97
  };
}

export default function App() {
  const [time2k, setTime2k] = useState<number>(DEFAULT_2K_TIME);
  const [timeLeft, setTimeLeft] = useState<number>(DEFAULT_2K_TIME);
  const [running, setRunning] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  const splits = calculateSplits(time2k);

  useEffect(() => {
    if (running) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [running]);

  return (
    <div style={{ textAlign: "center", padding: "40px", fontFamily: "Arial" }}>
      <h1>2K Pacing Coach</h1>

      <h3>Zielzeit (Sekunden)</h3>
      <input
        type="number"
        value={time2k}
        onChange={(e) => {
          const val = parseInt(e.target.value);
          setTime2k(val);
          setTimeLeft(val);
        }}
        style={{ fontSize: "20px", padding: "10px" }}
      />

      <h2>Splits</h2>
      <p>0–500m: {formatSeconds(splits.first)}</p>
      <p>500–1000m: {formatSeconds(splits.middle1)}</p>
      <p>1000–1500m: {formatSeconds(splits.middle2)}</p>
      <p>1500–2000m: {formatSeconds(splits.last)}</p>

      <h1 style={{ fontSize: "60px", marginTop: "40px" }}>
        {formatSeconds(timeLeft)}
      </h1>

      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={() => setRunning(false)}>Pause</button>
      <button onClick={() => {
        setRunning(false);
        setTimeLeft(time2k);
      }}>
        Reset
      </button>
    </div>
  );
}