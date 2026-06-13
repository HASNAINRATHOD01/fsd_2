import { useState } from "react";

import img1 from "./assets/react.svg"
import img2 from "./assets/hero.png"

// export default function us3(){
//     const [pic,setPic]=useState(img1)
//     function handleChange(){
//         setPic(img2)
//     }
//     return (<div>
//         <img src={pic} height={200} width={200} />
//         <button onClick={handleChange}>chage image</button>
//     </div>)
// }

// change continues image
export default function us3(){
    const imgs=[img1,img2]
    const [pic,setPic]=useState(img1)
    function handleChange(){
        if(pic==img1){
            setPic(img2)
        }
        else{
            setPic(img1)
        }
    }
    return (<div>
        <img src={pic} height={200} width={200} />
        <button onClick={handleChange}>chage image</button>
    </div>)
}