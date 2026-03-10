import { useState, useEffect } from "react";

export default function Clock() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const h       = time.getHours();
  const m       = time.getMinutes();
  const period  = h >= 12 ? "PM" : "AM";
  const h12     = h % 12 || 12;
  const mm      = String(m).padStart(2, "0");
  const greeting = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="clock">
      <span className="clock-time">
        {h12}:{mm} <span className="clock-period">{period}</span>
      </span>
      <span className="clock-greeting">{greeting} 👋</span>
    </div>
  );
}
