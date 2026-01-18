import { useState, useEffect, useRef } from "react";

const useThrottle = (value, interval = 500) => {
  const [throttledValue, setThrottledValue] = useState(value);

  const lastUpdated = useRef(0);

  useEffect(() => {
    const now = Date.now(); 
    const timePassed = now - lastUpdated.current;

    const updateValue = () => {
      setThrottledValue(value);
      lastUpdated.current = Date.now();
    };

    if (timePassed >= interval) {

      updateValue();
    } else {

      const delay = interval - timePassed;
      const timeoutId = setTimeout(updateValue, delay);

      return () => clearTimeout(timeoutId);
    }
  }, [value, interval]);

  return throttledValue;
};

export default useThrottle;
