import { useState,useEffect } from "react";

import axios from "axios"

export default function Ax(){
    const[myimg,setImg]=useState("")
    useEffect(()=>{
        setInterval(()=>{
            axios.get("https://dog.ceo/api/breeds/image/random").then((Response)=>{
                console.log(Response.data)
                setImg(Response.data)
            } )
            .catch((e)=>{console.log(e)})}
        ,2000),[]})
        return(<><img src={myimg.message} alt="no image" height="300px" width="300px"/></>)
}