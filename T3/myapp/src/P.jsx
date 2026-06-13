import P1 from "./P1"
import img1 from "./assets/hero.png"
import img2 from "./assets/react.svg"
export default function P(){
    const prod1=[{pic:img1,name:"Product1",price:3000},{pic:img2,name:"Product2",price:4000}]
    return(<div>
<P1 info={prod1}></P1>

    </div>)
}