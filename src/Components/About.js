import React from "react";

const About = () => {
  return (
    <div className="bg-green-50 min-h-screen px-6 py-10">
      
      
      <h1 className="text-4xl font-bold text-center text-green-800 mb-6">
        About Forest Kingdom
      </h1>

      
      <p className="max-w-4xl mx-auto text-lg text-gray-700 text-center mb-10">
        Forests are one of the most important natural ecosystems on Earth.
        They are home to millions of plants, animals, insects, and birds.
        Forest Kingdom is created to explore, learn, and protect the beauty
        of forests and wildlife.
      </p>

     
      <div className="max-w-5xl mx-auto grid gap-8">

        
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            🌳 What is a Forest?
          </h2>
          <p className="text-gray-700">
            A forest is a large area covered mainly with trees and plants.
            Forests help maintain the balance of nature by producing oxygen,
            absorbing carbon dioxide, and supporting biodiversity.
          </p>
        </div>

       
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            🌍 Importance of Forests
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Provide oxygen and clean air</li>
            <li>Home for wildlife and birds</li>
            <li>Prevent soil erosion and floods</li>
            <li>Control climate and rainfall</li>
            <li>Provide food, medicine, and resources</li>
          </ul>
        </div>

       
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            🐅 Animals in Forest
          </h2>
          <p className="text-gray-700">
            Forests are home to many animals like tigers, elephants, lions,
            deer, bears, foxes, wolves, birds, reptiles, and insects.
            Each animal plays an important role in maintaining the forest ecosystem.
          </p>
        </div>

        
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            🌲 Types of Forests
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Tropical Forests</li>
            <li>Temperate Forests</li>
            <li>Coniferous Forests</li>
            <li>Rainforests</li>
            <li>Mangrove Forests</li>
          </ul>
        </div>

        
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            🌱 Forest Conservation
          </h2>
          <p className="text-gray-700">
            Forest conservation means protecting forests from deforestation,
            pollution, and illegal hunting. By planting trees, reducing waste,
            and protecting wildlife, we can save forests for future generations.
          </p>
        </div>

        <div className="bg-green-700 text-white rounded-2xl p-6 text-center">
          <h2 className="text-2xl font-semibold mb-3">
            🌏 Our Mission
          </h2>
          <p>
            Our mission is to spread awareness about forests, wildlife,
            and environmental protection through Forest Kingdom.
            Together, we can protect nature and preserve life on Earth.
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;
