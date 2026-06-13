import { useState } from "react";

export default function us4(){
    const [btnTxt,setbtnTxt]=useState("show")
    const [txt,settxt]=useState("")
    function handleClick(){
        if(btnTxt=="show")
        {
            setbtnTxt("hide")
            settxt("hello")
        }
        else{
            setbtnTxt("show")
            settxt(" ")
        }
    }
    return (<div>

        <button onClick={handleClick}> {btnTxt}</button><br />

        <h1>{txt}</h1>
    </div>)
}