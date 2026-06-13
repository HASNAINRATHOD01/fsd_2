import {useState,useEffect} from 'react'
 function UE2()
 {
    const[date,setDate]=useState(new Date())
    useEffect(()=>{
            setInterval(()=>{
                setDate(new Date())
    },1000)},[])
    return(<>
    <h1>
        Hour:{date.getHours()}
        Min:{date.getMinutes()}
        Sec:{date.getSeconds()}
        </h1></>)
 }
 export default UE2
 //<h1>{date.toLoadeTimeString}</h1>
