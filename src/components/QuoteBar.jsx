import { useState, useEffect } from "react";
import { QUOTES } from "../constants/quotes";

export default function QuoteBar() {
  const [idx,  setIdx]  = useState(() => Math.floor(Math.random() * QUOTES.length));
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % QUOTES.length);
        setFade(true);
      }, 500);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  return (
    <p className="quote-text" style={{ opacity: fade ? 1 : 0, transition: "opacity 0.5s ease" }}>
      <span className="quote-star">✦</span> {QUOTES[idx]}
    </p>
  );
}
