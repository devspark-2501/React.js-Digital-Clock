import React, { useState, useEffect } from "react";

const App = () => {
  const currentTime = new Date();
  const [sec, setSec] = useState(currentTime.getSeconds());
  const [min, setMin] = useState(currentTime.getMinutes());
  const [hour, setHours] = useState(currentTime.getHours());

  useEffect(() => {
    const interval = setInterval(() => {
      const currentTime = new Date();
      setSec(currentTime.getSeconds());
      setMin(currentTime.getMinutes());
      setHours(currentTime.getHours());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Add leading zero
  const formatTime = (time) => (time < 10 ? `0${time}` : time);

  return (
    <div className="h-screen flex items-center justify-center from-emerald-500 to-teal-900 bg-slate-800">
      <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-2xl rounded-3xl px-16 py-10 text-center">
      
        <h1 className="text-6xl md:text-7xl font-bold text-white tracking-widest">
          {formatTime(hour)} : {formatTime(min)} : {formatTime(sec)}
        </h1>

        <p className="text-gray-300 mt-4 text-lg tracking-widest">
          Digital Clock
        </p>
      </div>
    </div>
  );
};

export default App;
