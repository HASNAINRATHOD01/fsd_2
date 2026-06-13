import { useState,useEffect} from "react"

function UE1(){
    const [countA,setCountA]=useState(0)
    const [countB,setCountB]=useState(0)
    function handleA(){
        setCountA(countA+1)

    }
    function handleB(){
        setCountB(countB+1)
    }
   // useEffect(()=>alert("clicked"))// no pass 
    //useEffect(()=>alert("clicked"),[])//  pass array  
    useEffect(()=>alert("clicked"),[countA,countB])//pass countA 
    return(<div>
        <button onClick={handleA}>A {countA}</button>
        <button onClick={handleB}>B {countB}</button>
    </div>)
}
export default UE1