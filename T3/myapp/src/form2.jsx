import { useState } from "react";

export default function From1(){
    const[FormData,setfromdata]=useState({})
   
    function handleChange(e)
    {
        const{name,value}=e.target

        setfromdata({...FormData,[name]:value})
    }
    function checkage(e){
        e.preventDefault()

        if(FormData.age>18)
        {
            alert("your age is about 18")
        }
        else{
            alert("your age is under 18")
        }

    }
    return(<form onSubmit={handleSubmit}>
            <input type="text" name="fname" onClick ={checkage}/>Firstname<br/>
           <input type="number" onClick ={checkage} name="age"  />age
           <input type="email" name="email"onClick ={checkage}/>age
            </form>)
}
