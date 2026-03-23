import React from 'react';
import { FaHeartCircleMinus } from "react-icons/fa6";
import { deleteFav } from '../services/addfavservice.js';

const Bookcardp = ({ removeid, preview, title, url, desc, author, index, onDelete }) => {
  const removefavourite = async (removeid) => {
    try {
      const result = await deleteFav(removeid);
      const data = await result.json();
      onDelete(removeid);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div key={index} className='h-[600px] rounded-lg shadow-lg overflow-hidden bg-white hover:shadow-xl transition-shadow duration-300 relative text-black'>
      <div className='h-[300px] flex justify-center rounded-lg relative overflow-hidden p-2'>
        <img src={url} alt={title} className='object-fill w-full h-full rounded-lg' />
        <FaHeartCircleMinus className='absolute bottom-4 right-4 size-6 fill-red-500 hover:scale-150 hover:cursor-pointer transition duration-300' onClick={() => removefavourite(removeid)} />
      </div>
      <div className='p-4 max-h-[240px] overflow-hidden'>
        <h2 className='text-xl font-bold mb-2'>{title}</h2>
        <p className='text-gray-700 mb-2'>Author: {author}</p>
        <p className='text-gray-700'>{desc}</p>
      </div>
      <button className='mt-4 mx-4 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition duration-300'>
        <a href={preview} target="_blank" rel="noopener noreferrer">Preview</a>
      </button>
    </div>
  );
};

export default Bookcardp;
