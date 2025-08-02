import React from "react";
import {Link} from "react-router-dom"

const ColorList = ({colors}) => {
    return (
        <>
        <ul>
            {colors.map(color=>(
                <li key={color.value}><Link key={color.value} to={`/colors/${color.name}`}>{color.name}</Link></li>
            ))}
        </ul>
        </>
    )
}

export default ColorList