import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Homepage from "./pages/Homepage"
import Catalog from "./pages/Catalog"
import About from "./pages/About"
import Balls from "./pages/Balls"
import Shoes from "./pages/Shoes"
import Accessories from "./pages/Accessories"
import Delivery from "./pages/Delivery"
import Contacts from "./pages/Contacts"
import Apparel from "./pages/Apparel"
import Payment from "./pages/Payment"
import Bags from "./pages/Bags"
import Hoops from "./pages/Hoops"
import Training from "./pages/Training"
import Protection from "./pages/Protection"
import Brands from "./pages/Brands"
import Login from "./pages/Login"
import Register from "./pages/Register"
import { AuthProvider } from "./pages/AuthContext"
import Cart from "./pages/Cart"

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/"            element={<Homepage />} />
        <Route path="/catalog"     element={<Catalog />} />
        <Route path="/about"       element={<About />} />
        <Route path="/balls"       element={<Balls />} />
        <Route path="/shoes"       element={<Shoes />} />
        <Route path="/accessories" element={<Accessories />} />
        <Route path="/delivery"    element={<Delivery />} />
        <Route path="/contacts"    element={<Contacts />} />
        <Route path="/apparel"     element={<Apparel />} />
        <Route path="/payment"     element={<Payment />} />
        <Route path="/bags"        element={<Bags />} />
        <Route path="/hoops"       element={<Hoops />} />
        <Route path="/training"    element={<Training />} />
        <Route path="/protection"  element={<Protection />} />
        <Route path="/brands"      element={<Brands />} />
        <Route path="/login"       element={<Login />} />
        <Route path="/register"    element={<Register />} />
        <Route path="/Cart"        element={<Cart />} />
      </Routes>
      <Footer />
    </AuthProvider>
  )
}

export default App