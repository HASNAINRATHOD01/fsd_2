import {BrowserRouter as Router,Route,Routes,Link} from 'react-router-dom'
import img1 from "./assets/hero.png"
import img2 from "./assets/react.svg"
import img3 from "./assets/vite.svg"
import Home from "./Task_T3_Home"
import Product from "./Task_T3_Product"
import NoPage from './Task_3_NoPage'


// ... imports ...

export default function Main() {
    const pr = [
      { pic: img1, name: "prod1", price: 8000 },
      { pic: img2, name: "prod2", price: 4000 },
      { pic: img3, name: "prod3", price: 5000 }
    ];
  
    return (
      <Router>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/product">Product</Link></li>
        </ul>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Changed 'imfo' to 'data' to match Product component */}
          <Route path="/product" element={<Product data={pr} />} />
          <Route path="*" element={<NoPage />} />
        </Routes>
      </Router>
    );
  }
  