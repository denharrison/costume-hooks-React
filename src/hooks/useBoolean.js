import { useCallback, useState } from "react";

const useBoolean = (initialValue = false) => {

      const [value, setValue] = useState(initialValue);

      const setTrue = useCallback(() => {
        setValue(true)
      }, [])

      const setFalse = useCallback(() => {
        setValue(false)
      }, [])

      const toggle = useCallback(() => {
        setValue((prev) => !prev)
      }, [])

      return ({ value: value, setFalse: setFalse, setTrue: setTrue, toggle: toggle,})
 

}

export default useBoolean