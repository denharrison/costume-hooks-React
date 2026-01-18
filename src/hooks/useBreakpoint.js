import { useState, useEffect } from "react";

const createBreakpoint = (breakpoints) => {

  const sortedBreakpoints = Object.entries(breakpoints).sort(
    (a, b) => b[1] - a[1],
  );

  const getBreakpoint = (width) => {
    for (const [name, minWidth] of sortedBreakpoints) {
      if (width >= minWidth) {
        return name;
      }
    }
  };

  return () => {
    const [breakpoint, setBreakpoint] = useState(() =>
      getBreakpoint(typeof window !== "undefined" ? window.innerWidth : 0),
    );

    useEffect(() => {
      const handleResize = () => {
        const currentName = getBreakpoint(window.innerWidth);
        setBreakpoint(currentName);
      };

      window.addEventListener("resize", handleResize);

      handleResize();

      return () => window.removeEventListener("resize", handleResize);
    }, []);

    return breakpoint;
  };
};

export default createBreakpoint;
