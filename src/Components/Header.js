import React from 'react'
import backgroundImage from "../assets/bg-img.jpg";

const Header = () => {
  return ( 
    <div
        className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-white"
                 style={{ backgroundImage: `url(${backgroundImage})` }}
              >
                <h1 className="text-5xl font-bold mb-6">Discover the Animal Kingdom 🐾</h1>
                <button className="bg-green-600 px-6 py-3 rounded hover:bg-green-700">
                  Explore
                </button>
    </div>
  )
}
 export default Header;