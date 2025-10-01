import React, { useState } from 'react';

const UseInputField = (defaultValue) => {
const [filedValue,setFiledValue]=useState(defaultValue)

const handelFiledOnChange =(e)=>{
    setFiledValue(e.target.value);
}
return[filedValue,handelFiledOnChange]
};

export default UseInputField;