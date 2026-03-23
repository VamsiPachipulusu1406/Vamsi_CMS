import React, { useState } from 'react';
import { addfav } from '../services/addfavservice.js';

const Bookcard = ({ id, preview, title, url, desc, author, index }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const addfavourite = async (e, id, title, url, desc, author, preview) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const email = localStorage.getItem("email");
      const userId = localStorage.getItem("userId");

      if (!email || !userId) {
        alert("Please login first");
        setIsLoading(false);
        return;
      }

      const favdetails = { id, title, url, desc, author, preview, email };
      const result = await addfav(favdetails);
      await result.json();
      setIsFavorite(true);
    } catch (error) {
      console.error(error);
      alert("Error adding to favorites");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div key={index} className='border border-gray-200 rounded-lg p-4 hover:shadow-lg transition duration-300'>
      <div className='mb-4'>
        <img 
          src={url} 
          alt={title} 
          className='w-full h-64 object-cover rounded-lg'
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/200x300?text=No+Image";
          }}
        />
      </div>

      <h3 className='text-lg font-bold text-gray-800 mb-2 line-clamp-2'>{title}</h3>
      <p className='text-sm text-gray-600 mb-1'>Author: {author}</p>
      <p className='text-xs text-gray-500 mb-3 line-clamp-3'>{desc}</p>

      <div className='flex gap-2'>
        <a
          href={preview}
          target='_blank'
          rel='noopener noreferrer'
          className='flex-1 bg-blue-500 text-white px-3 py-2 rounded text-sm hover:bg-blue-600 transition text-center'
        >
          Preview
        </a>
        <button
          onClick={(e) => addfavourite(e, id, title, url, desc, author, preview)}
          disabled={isLoading || isFavorite}
          className={`flex-1 px-3 py-2 rounded text-sm transition ${
            isFavorite
              ? 'bg-red-500 text-white cursor-not-allowed'
              : 'bg-red-400 text-white hover:bg-red-500'
          }`}
        >
          {isLoading ? 'Adding...' : isFavorite ? '❤️ Favorited' : '🤍 Favorite'}
        </button>
      </div>
    </div>
  );
};

export default Bookcard;
