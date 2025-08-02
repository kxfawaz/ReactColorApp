import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ColorDetail.css"


const ColorDetail = ({colors}) => {
    const {name} = useParams();

    const color = colors.find(c=>c.name === name)

    if (!color) {
    return <p>Sorry, I couldn’t find a color named “{name}”.</p>;
  }
  const navigate = useNavigate();


    return(
        <div className="color-bg" style={{backgroundColor:color.value}}>
                <h3>Color: {color.name}</h3>
                <h3>Enjoy the beauty of {color.name}</h3>

                <button onClick={()=> navigate('-1')}>Back</button>
        </div>
    )

}

export default ColorDetail