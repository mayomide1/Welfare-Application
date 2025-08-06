import Forgotpassword from "./components/Forgotpassword"
import Identity from "./components/Identity"
import Loginpage from "./components/loginpage"
import { Route, Routes } from "react-router-dom"
import Sidebar from "./components/Sidebar"
import Dashboard from "./components/Dashboard"
import Savings from "./components/Savings"
import Loans from "./components/Loans"
import Support from "./components/Support"
import Wallet from "./components/Wallet"
import Product from "./components/Product"
import CreditSales from "./components/CreditSales"
import Withdrawal from "./components/Withdrawal"


function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Loginpage/>} />
      <Route path="/login" element={<Loginpage/>} />
      <Route path="/identity" element={<Identity/>} />
      <Route path="/forgotpassword" element={<Forgotpassword/>} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/saving" element={<Savings/>} />
      <Route path="/wallet" element={<Wallet/>} />
      <Route path="/loan" element={<Loans/>} />
      <Route path="/product" element={<Product/>} />
      <Route path="/sales" element={<CreditSales/>} />
      <Route path="/withdrawal" element={<Withdrawal/>} />
      <Route path="/support" element={<Support/>} />
    </Routes>
    </>
  )
}

export default App
