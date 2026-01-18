import { useState } from "react";

const useDefault = (defaultValue, initialValue) => {

    const [value, setValue] = useState(initialValue);
    let checkValue = value
    if(checkValue === null || checkValue === undefined ) checkValue = defaultValue 

    return [checkValue, setValue ]

};

export default useDefault