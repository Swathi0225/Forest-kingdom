import React from "react";
import animal1 from "../assets/Tiger.jpg"; 
import animal2 from "../assets/Elephant.jpg"; 
import animal3 from "../assets/bear.jpg";
import animal4 from "../assets/cheetah.jpg";
import animal5 from "../assets/giraffe-wild.jpg";
import animal6 from "../assets/lion.jpg";
import animal7 from "../assets/zebra.jpg";
import animal8 from "../assets/panda.jpg";

const animals = [
  {img: animal1, name:"Tiger", life: "15 years" },
  {img: animal2, name:"Elephant", life: "60 years" },
  {img: animal3, name:"bear", life: "14 years" },
  {img: animal4, name:"cheetah", life: "20 years" },
  {img: animal5, name:"giraffe", life: "25 years" },
  {img: animal6, name:"lion", life: "5 years" },
  {img: animal7, name:"zebra", life: "15 years" },
  {img: animal8, name:"panda", life: "20+ years"}

];

function Home() {
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols- 3 gap-6 p-6">
      {animals.map((animal,index)=> (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-md p-4 flex flex-col items-center" >
            <img
            src={animal.img}
            alt={animal.name}
            className="w-48 h-48 object-cover rounded-xl"
          />

          <h2 className="mt-3 text-xl font-semibold">
            {animal.name}
          </h2>

          <p className="text-gray-600">
            Life Span: {animal.life}
          </p>

          <button className="mt-3 px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
            Explore
          </button>
        </div>
      ))}
    </div>
    
    );
};

export default Home;
