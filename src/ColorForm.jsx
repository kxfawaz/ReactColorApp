import React, {useState} from "react";


const ColorForm = () => {
    const initialState = {
        name:'',
        value:"#000000"
    }
    const [formData,setFormData] = useState(initialState)

    const handleChange = e => {
        const {name,value} = e.target;
        setFormData(fd => ({...fd, [name]: value}))
    }

    const handleSubmit = e => {
    e.preventDefault();
    console.log("new color:", formData);
    // …do something with formData…
    setFormData(initialState);
  };


    return(
        <>
        <form onSubmit={handleSubmit}>
            <div className="color-name">
            <label htmlFor="name">Color Name</label>
            <input id="name" name="name" type="text" placeholder="color name" 
            value={formData.name} onChange={handleChange}/>
            </div>


            <div className="color-value">
            <label htmlFor="value">Color Value</label>
            <input id="value" name="value" type="color" placeholder="color value" 
            value={formData.value} onChange={handleChange}/>
            </div>
            <button type="submit">Add Color</button>
        </form>
        </>
    )
}

export default ColorForm