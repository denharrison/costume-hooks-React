import { useState, useCallback } from "react";

const useObject = (initialValue = {}) => {
  const [state, setState] = useState(initialValue);

  const handleUpdate = useCallback((update) => {
    setState((prev) => {

      const patch = typeof update === "function" ? update(prev) : update;

      return {
        ...prev,
        ...patch,
      };
    });
  }, []);

  return [state, handleUpdate];
};

export default useObject;
