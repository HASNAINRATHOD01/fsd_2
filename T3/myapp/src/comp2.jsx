import { createContext } from "react";
import Comp3 from './comp3'
const str=createContext()
export default function Comp2(){
    return(<str.Provider value="students">
        <Comp3/>
        </str.Provider>)
}
export{str}