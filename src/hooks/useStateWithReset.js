import { useCallback, useState } from "react"

const useStateWithReset = (initialValue) => {

    const [value, setValue] = useState(initialValue)

    const reset = useCallback(() => {

        setValue ( initialValue )

    }, [initialValue])

    return [value, setValue, reset]

}

export default useStateWithReset 