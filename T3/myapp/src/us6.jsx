import { useState } from "react";

import img2 from "./assets/react.svg"
import img1 from "./assets/hero.png"
import img3 from "./assets/vite.svg"
import img4 from "./assets/React_D.jpg"
import img5 from "./assets/React_.jpg"

export default function us5(){
    const arr=[img1,img2,img3]
    const [myimage,setimage]=useState(arr[0])

    function handleChage(){
        const randonIndex=Math.floor(Math.random*arr.length)
        setimage(arr[randonIndex])
    }
        return(<div>
            <img src={myimage} height={200} width={200}/>
            <button onClick={handleChage}>change image</button>
        </div>)
}