import React, { useState } from 'react';
import { FiHeart, FiBook, FiStar, FiExternalLink } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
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
    <div key={index} className='group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden transform hover:scale-105 h-full flex flex-col'>
      {/* Image Container */}
      <div className='relative h-72 overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300'>
        <img 
          src={url} 
          alt={title} 
          className='w-full h-full object-cover group-hover:scale-110 transition duration-300'
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/200x300?text=No+Image";
          }}
        />
        
        {/* Overlay */}
        <div className='absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition duration-300 flex items-center justify-center'>
          <div className='opacity-0 group-hover:opacity-100 transition duration-300 flex gap-3'>
            <button
              onClick={(e) => addfavourite(e, id, title, url, desc, author, preview)}
              disabled={isLoading || isFavorite}
              className={`p-3 rounded-full transition duration-300 ${
                isFavorite
                  ? 'bg-red-500 text-white'
                  : 'bg-white text-red-500 hover:bg-red-500 hover:text-white'
              }`}
            >
              {isFavorite ? <FaHeart size={20} /> : <FiHeart size={20} />}
            </button>
            {preview && (
              <a
                href={preview}
                target="_blank"
                rel="noopener noreferrer"
                className='p-3 rounded-full bg-white text-blue-500 hover:bg-blue-500 hover:text-white transition duration-300'
              >
                <FiExternalLink size={20} />
              </a>
            )}
          </div>
        </div>

        {/* Badge */}
        <div className='absolute top-3 right-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1'>
          <FiBook size={12} />
          Book
        </div>
      </div>

      {/* Content */}
      <div className='p-5 flex-1 flex flex-col'>
        <h3 className='text-sm font-bold text-gray-800 line-clamp-2 mb-2 group-hover:text-purple-600 transition'>
          {title}
        </h3>

        <p className='text-xs text-gray-600 mb-3 line-clamp-1'>
          by {author || "Unknown Author"}
        </p>

        {/* Rating */}
        <div className='flex items-center gap-1 mb-3'>
          <div className='flex text-yellow-400'>
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} size={12} fill="currentColor" />
            ))}
          </div>
          <span className='text-xs text-gray-600'>(4.5)</span>
        </div>

        {/* Description */}
        <p className='text-xs text-gray-500 line-clamp-2 mb-4 flex-1'>
          {desc || "No description available"}
        </p>

        {/* Action Button */}
        <button
          onClick={(e) => addfavourite(e, id, title, url, desc, author, preview)}
          disabled={isLoading || isFavorite}
          className={`w-full py-2 rounded-lg font-semibold transition duration-300 flex items-center justify-center gap-2 text-sm ${
            isFavorite
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:from-purple-600 hover:to-pink-600'
          }`}
        >
          <FiHeart size={16} />
          {isFavorite ? 'Added' : 'Add to Favorites'}
        </button>
      </div>
    </div>
  );
};

export default Bookcard;
