import React from 'react';
import Navbar from '../components/Navbar';
import image1 from '../../public/assets/1.jpg';
import image2 from '../../public/assets/2.jpg';
import { Link } from 'react-router-dom';

const Chatbot = () => {
  return (
    <div className="bg-gray-900 min-h-screen">
      <Navbar />
      <h1 className='text-white text-center text-4xl mt-8'>I am chatbot</h1>
      <div className="container mx-auto p-4">
        <h2 className="text-white text-center text-2xl mb-8">Select a Chatbot Interface</h2>
        <div className="layout-options flex justify-center gap-8">
{/*           
        <a href="/lay1.html" target="_blank" rel="noopener noreferrer">
        <div className="box w-100 h-64 bg-gray-800 rounded-lg overflow-hidden shadow-lg">
              <img src={image1} alt="Chatbot 1" className="w-full h-full object-cover" />
            </div>
</a>
<a href="/lay2.html" target="_blank" rel="noopener noreferrer">
        <div className="box w-100 h-64 bg-gray-800 rounded-lg overflow-hidden shadow-lg">
              <img src={image2} alt="Chatbot 2" className="w-full h-full object-cover" />
            </div>
</a> */}
          <Link to="/lay1">
          <div className="box w-100 h-64 bg-gray-800 rounded-lg overflow-hidden shadow-lg">
              <img src={image1} alt="Chatbot 1" className="w-full h-full object-cover" />
            </div>
          </Link>
          <Link to="/lay2">
          <div className="box w-100 h-64 bg-gray-800 rounded-lg overflow-hidden shadow-lg">
              <img src={image2} alt="Chatbot 2" className="w-full h-full object-cover" />
            </div>
          </Link>
        </div>
      </div>
      <script>
        {`
          function selectChatbot(chatbotId) {
            document.getElementById('chatbot1').style.display = 'none';
            document.getElementById('chatbot2').style.display = 'none';
            document.getElementById(chatbotId).style.display = 'block';
          }
        `}
      </script>
    </div>
  );
};

export default Chatbot;
