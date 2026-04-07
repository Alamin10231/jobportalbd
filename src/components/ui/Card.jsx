import React from 'react'

export const Card = ({ title, description, linkText, onClick }) => {

 
;

  return (
    <div className="bg-[#E6F7F5] rounded-lg shadow-md p-6 flex flex-col justify-between hover:shadow-xl transition-shadow">
      {/* Title */}
      <h3 className="text-xl font-bold mb-2">{title}</h3>

      {/* Description */}
      <p className="text-gray-700 mb-4">{description}</p>

      {/* Button */}
      <button
        onClick={onClick}
        className="bg-[#FF5C8D] text-white px-4 py-2 rounded-md hover:bg-[#FF4070] transition-colors"
      >
        {linkText}
      </button>
    </div>
  );
};
  

