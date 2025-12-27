import React from "react";
import animal1 from "../assets/Tiger.jpg"; 
import animal2 from "../assets/Elepant.jpg"; 

const Home = () => {
  
  return (
    
    <div className="bg-white rounded-2xl shadow-md p-4 flex flex-row items-center gap-5 ">
      
      <img src={animal1} alt='img1' className="w-48 h-48 object-cover rounded mb-4"/>
      <img src={animal2} alt='img1' className="w-48 h-48 object-cover rounded mb-4"/>

     
      
    </div>
    
    );
};

export default Home;
