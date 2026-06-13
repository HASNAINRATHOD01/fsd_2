import { useState } from "react";

export default function From1(){
    const[FormData,setfromdata]=useState({})
    function handleChange(e)
    {
        const{name,value}=e.target

        setfromdata({...FormData,[name]:value})
    }
    function handleSubmit(e){
        e.preventDefault()
        alert("your form has been submitted .\n Name:"+FormData.fname+"\n Email:"+FormData.eid+"\n City :"+FormData.city+"gender:"+FormData.gen)

        if(FormData.pass!==FormData.cpass)
        {
            alert("password & confirm password must be same ")
        }
        else if(FormData.pass.length<=8)   
        {
            alert("password length must be greater than 8 ")
        }
        else{
            alert("welcome "+FormData.fname+"\n your email id is :"+FormData.eid)
        }

    }
    return(<form onSubmit={handleSubmit}>
            <input type="text" name="fname" onChange={handleChange}/>Firstname<br/>
            <input type="email" name="eid" onChange={handleChange}/>email<br/>
            
            <input type="password" name="pass" onChange={handleChange}/><br/>
            
            <input type="password" name="cpass" onChange={handleChange}/><br/>
            
            <textarea name="msg" onChange={handleChange}/> <br/>
            
            <select name="city" onChange={handleChange}>
            <option value="Ahmedabad">AHM</option>
            <option value="Gandhinagar">GNR</option>
            </select> <br/>

            <input type="radio" name="gen" value="Female" onChange={handleChange}/>Female<br/>
            <input type="radio" name="gen" value="male" onChange={handleChange}/>Male<br/>
            <input type="submit"/>
            </form>)
}