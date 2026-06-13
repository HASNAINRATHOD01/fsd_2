// import {useState} from "react"
//  export default function us1(){
//     const [count,setCout]=useState(0)

//     function handleCount(){
//         setCout(count+1)

//     }
//     return(<div>

//         <p>you have clicked {count} times</p>
//         <button onClick={handleCount}>Click</button>
//     </div>)
// }

//mcq
// import {useState} from "react"
//  export default function us1(){
//     const [count,setCout]=useState(10)

//     return(<div>

//         <p>you have clicked {count} times</p>
//         <button onClick={()=>{
//                 setCout(count-1)
//             }
//         }>Click</button>
//     </div>)
// }
// task 1
import {useState} from "react"
 export default function us1(){
    const [num,setnum]=useState(0)
    function increment(){
        if (num<10){
            setnum(num+1)
        }
    }
    function decrement(){
        if (num>0){
            setnum(num-1)
        }
    }
    return(<div>

        <h1>{num} </h1><br/>
        <button onClick={increment}>increment</button> <br /> <button onClick={decrement}>decrement</button>
    </div>)
}