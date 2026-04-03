import { useState } from 'react'
import './App.css'
import Banner from './components/Banner'
import Cart from './components/Cart'
import Footer from './components/Footer'
import Models from './components/Models'
import NavBar from './components/NavBar'

const getModels = async() => {
  const res = await fetch("/models.json");
  return res.json();
}

const modelPromise = getModels();

function App() {
  const [activeTab, setActiveTab] = useState("model");
  const [carts, setCarts] = useState([]);

  return (
    <>
      <NavBar/>

      <Banner/>

      {/* name of each tab group should be unique */}
      <div className="tabs tabs-box justify-center bg-transparent">
        <input type="radio" name="my_tabs_1" className={`tab rounded-full w-40 font-semibold transition-all duration-300 ${
        activeTab === "model"
        ? "bg-linear-to-br from-pink-500 to-red-500 text-white border-none"
        : "bg-transparent border border-gray-400 text-gray-600" } `} aria-label="Models" onClick={() => setActiveTab("model")} checked={activeTab === "model"} readOnly/>
        
        <input type="radio" name="my_tabs_1" className={`tab rounded-full w-40 font-semibold transition-all duration-300 ml-2 ${activeTab === "cart" 
        ? "bg-linear-to-br from-pink-500 to-red-500 text-white border-none" 
        : "bg-transparent border border-gray-400 text-gray-600" }`} aria-label={`Cart (${carts.length})`} onClick={() => setActiveTab("cart")} checked={activeTab === "cart"} readOnly/>
      </div>

      {activeTab === "model" && <Models modelPromise={modelPromise} carts={carts} setCarts={setCarts}/>}

      {activeTab === "cart" && <Cart carts={carts} setCarts={setCarts}/>}

      <Footer/>
    </>
  )
}

export default App
