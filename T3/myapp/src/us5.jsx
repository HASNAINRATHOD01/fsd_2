import { useState } from "react";

export default function us5(){
    const [name,setname]=useState("LJ University")
    const [txtcolor,setTxtColor]=useState("blue")
    const [hideTxt,setHidetxt]=useState("reackJshooks")
    const [btntxt,setbtntxt]=useState("Hide")

    function showhide(){
        if(btntxt=="Hide")
        {
            setbtntxt("show")
            setHidetxt("")
        }
        else{
            setbtntxt("Hide")
            setHidetxt("reactjshooks")
        }
    }
    function changename(){
        if(name=="LJ University")
        {
            setname("welcome students")
        }
        else{
           setname("LJ University")
        }
    }
    function changeColor(){
        console.log("dksf;")
        if(txtcolor=="Red")
        {
            setTxtColor("blue")
        }
        else{
           setTxtColor("Red")
        }
    }
    return (<div>

        <button onClick={changename}> change text</button><br />
        <button onDoubleClick={changeColor}> change color </button><br />
        <button onClick={showhide}> {btntxt}</button>


        <h2 style={{color:txtcolor}}>{name}</h2>
        <h2>{hideTxt}</h2>
    </div>)
} 