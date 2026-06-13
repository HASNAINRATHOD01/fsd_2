import {BrowserRouter as Router,Route,Routes,Link} from 'react-router-dom'
import Home from "./Home"
import Contact from "./Contact"
import Shop from "./Shop"
import Nopage from "./Nopage"

function my(){
    return(<div>
        <Router>
            <ul>
        <li><Link to="/">Home</Link></li>
      <li><Link to="/shop">Shop</Link></li>
      <li><Link to="/contact">Contact</Link></li>
    </ul>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Nopage />} />
        </Routes>
        </Router>
    </div>)
}