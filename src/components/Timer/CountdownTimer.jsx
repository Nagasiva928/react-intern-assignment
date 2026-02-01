import { useEffect, useState } from "react";

const CountdownTimer = () => {
  const [time, setTime] = useState(5000);

  useEffect(() => {
    const id = setInterval(() => {
      setTime((t) => Math.max(t - 100, 0));
    }, 100);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-6 text-center">
      <h2 className="text-xl font-semibold mb-2">
        ⏳ Countdown Timer
      </h2>
      <p className="text-2xl font-mono text-blue-600">
        {time} ms
      </p>
    </div>
  );
};

export default CountdownTimer;
