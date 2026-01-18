import { useState, useEffect, useCallback, useRef } from "react";

const useCountdown = ({
  countStart,
  countStop = 0,
  intervalMs = 1000,
  isIncrement = false,
}) => {
  const [count, setCount] = useState(countStart);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef(null);

  const stop = useCallback(() => setIsActive(false), []);

  const start = useCallback(() => {
    const alreadyFinished = isIncrement
      ? count >= countStop
      : count <= countStop;
    if (!alreadyFinished) {
      setIsActive(true);
    }
  }, [count, countStop, isIncrement]);

  const reset = useCallback(() => {
    setIsActive(false);
    setCount(countStart);
  }, [countStart]);

  useEffect(() => {
    if (!isActive) return;

    intervalRef.current = setInterval(() => {
      setCount((prev) => {
        const nextValue = isIncrement ? prev + 1 : prev - 1;
        const willFinish = isIncrement
          ? nextValue >= countStop
          : nextValue <= countStop;

        if (willFinish) {
          setIsActive(false); 
          return countStop;
        }
        return nextValue;
      });
    }, intervalMs);

    return () => clearInterval(intervalRef.current);
  }, [isActive, countStop, intervalMs, isIncrement]);

  return { count, start, stop, reset };
};

export default useCountdown;
