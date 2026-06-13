import { useState} from "react";

function Fm(){
    const[car,setCar]=useState("Creta")
    function handleChange(e){
        setCar(e.target.value)
    }
    function handleSubmit(e){
        alert("you have selected car"+car)
        e.preventDefault()
    }
    return(<from onSubmit={handleSubmit}>
        <select name="a" onChange={handleChange}>
            <option value="Creta">
            Creta
            </option >
            <option value="kia">
                Kia
            </option>
            <option value="BMW">
                BMW
            </option>
        </select>
        <input type="submit" />
    </from>)
}
export default Fm