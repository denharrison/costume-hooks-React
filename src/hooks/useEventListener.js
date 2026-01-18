import { useEffect, useRef } from "react";

const useEventListener = (type, handler, target, options = {}) => {

  const savedHandler = useRef(handler);


  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {

    const targetElement =
      target && "current" in target ? target.current : target || window;

    if (!targetElement || !targetElement.addEventListener) return;

    const eventListener = (event) => savedHandler.current(event);

    targetElement.addEventListener(type, eventListener, options);

    return () => {
      targetElement.removeEventListener(type, eventListener, options);
    };
  }, [type, target, options]);
};

export default useEventListener;
