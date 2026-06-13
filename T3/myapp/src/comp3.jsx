import { useContext } from "react"
import {sty} from './comp1'
import {str} from './comp2'
function Comp3(){
    const Style1=useContext(sty)
    const String1=useContext(str)
    return(<h1 style={Style1}>Welcome {String1}</h1>)
}
export  default Comp3