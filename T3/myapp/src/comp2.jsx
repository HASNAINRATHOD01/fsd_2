import { createContext } from "react";
import Comp3 from './comp3'
const str=createContext()
function Comp2(){
    return(<str.Provider value="students">
        <Comp3/>
        </str.Provider>)
    
}
export default Comp2
export{str}