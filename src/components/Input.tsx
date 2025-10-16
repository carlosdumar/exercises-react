'use client'

import { useState } from "react"

export function Kelvin({ value }) {
  return <div className="temp">{parseInt(value || 0) + 273.15}K</div>;
};

const Input = (props)  => {
    const [value, setValue] = useState<string>("")

    return (
        <>
            <input type="text" value={value} onChange={(event) => setValue(event.target.value)} placeholder="Temp in C"/>
            {props.children(value)}
        </>
        

    )
}

export default Input