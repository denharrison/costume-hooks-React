import { useEffect, useRef } from "react";

const useKeyPress = (key, callback, options = {}) => {

  const { target = window, event = "keydown" } = options;

  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {

    const targetElement =
      target && "current" in target ? target.current : target;

    if (!targetElement) return;

    const handler = (eventObject) => {
      if (eventObject.key === key) {
        savedCallback.current(eventObject);
      }
    };

    targetElement.addEventListener(event, handler);

    return () => {
      targetElement.removeEventListener(event, handler);
    };
  }, [key, target, event]); 
};

export default useKeyPress;
