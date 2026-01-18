import { useEffect } from "react";

const useClickOutside = (
  ref,
  handler,
  eventType = "mousedown",
  eventOptions = {},
) => {
  useEffect(() => {
    const listener = (event) => {
      const element = ref?.current;

      if (!element || element.contains(event.target)) {
        return;
      }

      handler(event);
    };

    document.addEventListener(eventType, listener, eventOptions);

    return () => {
      document.removeEventListener(eventType, listener, eventOptions);
    };
  }, [ref, handler, eventType, eventOptions]);
};

export default useClickOutside;
