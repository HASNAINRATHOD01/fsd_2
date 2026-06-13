import { useState } from "react";

export default function us2(){
    const[sty,setSty]=useState("yellow")

    function handleclick(){
        setSty("blue")
    }

return (<div>
    <button onClick={handleclick}>change style</button>
    <h1 style={{backgroundColor:sty}}>hello with style</h1>
</div>)
}