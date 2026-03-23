import { createContext, useContext, useEffect, useState } from "react";

const UserActivityContext = createContext();

export const UserActivityProvider = ({ children }) => {
  const [clicks, setClicks] = useState(0);
  const [timeSpent, setTimeSpent] = useState(0);
  const [startTime, setStartTime] = useState(Date.now());

  useEffect(() => {
    const handleClick = () => setClicks((prev) => prev + 1);
    window.addEventListener("click", handleClick);

    return () => window.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeSpent(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime]);

  useEffect(() => {
    localStorage.setItem("userActivity", JSON.stringify({ clicks, timeSpent }));
  }, [clicks, timeSpent]);

  return (
    <UserActivityContext.Provider value={{ clicks, timeSpent }}>
      {children}
    </UserActivityContext.Provider>
  );
};

export const useUserActivity = () => useContext(UserActivityContext);
