import { useCallback, useState } from "react";

const useToggle = (defaultValue = false) => {

    const [value, setValue ] = useState(defaultValue)

    const toggle = useCallback(() => {

        setValue((prev) => !prev)

    }, [])

    return [value, toggle, setValue]

};

export default useToggle