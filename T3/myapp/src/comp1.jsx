import { createContext } from "react";
import Comp2 from './comp2'
const sty=createContext()
const myStyle={backgroundColor:'cyan',color:'blue',fontSize:'50px'}
function Comp1(){
    return(<sty.Provider value={myStyle}>
        <Comp2/>
        </sty.Provider>)
}
export default Comp1
export {sty}