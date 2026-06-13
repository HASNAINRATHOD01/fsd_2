import { useState,useEffect } from "react";

import axios from "axios";

 export default function Ax1(){
    const[myimg,setImg]=useState("")

function fetchImg(){
    axios
    .get("https://dog.ceo/api/breeds/image/random")
    .then((Response)=>{
        setImg(Response.data)})
    .catch((e)=>{console.log(e)})}
    useEffect(fetchImg,[])
    return(<>
        <img src={myimg.message} alt="no image" height="300px" width="300ox"/>
        <button onClick={fetchImg}>change Image</button>
    </>)    
    } 