import { useState, useCallback } from "react";

const useMap = (initialValue) => {

  const [map, setMap] = useState(() => new Map(initialValue));


  const set = useCallback((key, value) => {
    setMap((prev) => {
      const copy = new Map(prev);
      copy.set(key, value);
      return copy;
    });
  }, []);

  const setAll = useCallback((entries) => {
    setMap(new Map(entries));
  }, []);

  const remove = useCallback((key) => {
    setMap((prev) => {
      const copy = new Map(prev);
      copy.delete(key);
      return copy;
    });
  }, []);

  const reset = useCallback(() => {
    setMap(new Map());
  }, []);

  return {
    map,
    set,
    setAll,
    remove,
    reset,
  };
};

export default useMap;
