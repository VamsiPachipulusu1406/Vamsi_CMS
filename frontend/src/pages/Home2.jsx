import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch } from "react-icons/fa";
import Navbar from '../components/Navbar';
import coverpage from '../../public/assets/images.jpg';
import Bookcard from '../components/Bookcard';
import './Home.css';

const Home2 = () => {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate('/login');
    } else {
      const userId = localStorage.getItem("userId"); // Assuming userId is stored in localStorage
      fetch(`http://localhost:1500/api/user/search/get/${userId}`)
        .then(response => response.json())
        .then(data => {
          if (data.length > 0) {
            const lastQuery = data[data.length - 1].query;
            //  add api key here
            fetch(`https://www.googleapis.com/books/v1/volumes?q=${lastQuery}&key=`)
              .then(response => response.json())
              .then(data => {
                setRecommendations(data.items || []);
              })
              .catch(error => console.error(error));
          }
        })
        .catch(error => console.error(error));
    }
  }, [navigate, token]);

  useEffect(() => {
    const storedBooks = localStorage.getItem("books");
    const storedSearchHistory = localStorage.getItem("searchHistory");

    if (storedBooks) {
      try {
        setBooks(JSON.parse(storedBooks));
      } catch (error) {
        console.error("Error parsing books from localStorage:", error);
      }
    }

    // if (storedSearchHistory) {
    //   try {
    //     generateRecommendations(JSON.parse(storedSearchHistory));
    //   } catch (error) {
    //     console.error("Error parsing search history from localStorage:", error);
    //   }
    // }
  }, []);

  const findbook = async () => {
    setLoading(true);
    try {
      const book = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&key=AIzaSyBUJQxwz5YlFcrb9WRncLNs7mxQ1jg6Dws`);
      const data = await book.json();
      const items = data.items;
      setBooks(items);
      localStorage.setItem("books", JSON.stringify(items));

      // Save search query to backend
      const userId = localStorage.getItem("userId"); // Assuming userId is stored in localStorage
      await fetch('http://localhost:1500/api/user/search/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ userId, query })
      });

      // Save search query to history
      let searchHistory = JSON.parse(localStorage.getItem("searchHistory")) || [];
      searchHistory.push(query);
      localStorage.setItem("searchHistory", JSON.stringify(searchHistory));

      // Generate recommendations
      // generateRecommendations(searchHistory);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // const generateRecommendations = (searchHistory) => {
  //   // Simple recommendation logic: recommend books based on the most recent search query
  //   const lastQuery = searchHistory[searchHistory.length - 1];
  //   fetch(`https://www.googleapis.com/books/v1/volumes?q=${lastQuery}&key=AIzaSyBUJQxwz5YlFcrb9WRncLNs7mxQ1jg6Dws`)
  //     .then(response => response.json())
  //     .then(data => {
  //       setRecommendations(data.items || []);
  //     })
  //     .catch(error => console.error(error));
  // };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      if (query) {
        findbook();
      } else {
        alert("Please enter a query");
      }
    }
  };

  const handlesearch = () => {
    if (query) {
      findbook();
    } else {
      alert("Please enter a query");
    }
  };

  return (
    <>
      <Navbar />
      <div className='home p-4 bg-gray-100 min-h-screen'>
        <div className="hero text-black w-full flex flex-col gap-16 mb-8">
          <h1 className='text-center text-xl lg:text-4xl mt-8 animate-fade-in'>Welcome to BookCMS!<i>Find your favourite books in a click personalised by AI</i></h1>
          <div className="mt-8 flex justify-center items-center ">
            <input
              type="text"
              className="w-1/2 h-full p-3 border rounded-lg border-gray-300 bg-white text-black outline-none hover:bg-gray-200 transition duration-300 ease-in-out"
              placeholder='Search for books...'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <FaSearch className='size-12 ml-4 border p-2 hover:scale-105 hover:cursor-pointer hover:bg-gray-200 hover:text-black rounded-lg transition duration-300 ease-in-out' onClick={handlesearch} />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center">
            <div className="loader"></div>
          </div>
        ) : (
          <div className='mt-8 w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4'>
            {books.map((item, index) => {
              const id = item?.id;
              const preview = item?.volumeInfo?.previewLink || "hello";
              const title = item.volumeInfo?.title;
              const url = item.volumeInfo?.imageLinks?.thumbnail || coverpage;
              const desc = item.volumeInfo?.description || 'No description available';
              let author = item.volumeInfo?.authors || ['Unknown author'];
              author = author.join(', ');

              return (
                <Bookcard id={id} preview={preview} title={title} url={url} desc={desc} author={author} index={index} />
              );
            })}
          </div>
        )}

        <div className='mt-8'>
          <h2 className='text-black text-center text-2xl'>Recommended Books</h2>
          <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4'>
            {recommendations.map((item, index) => {
              const id = item?.id;
              const preview = item?.volumeInfo?.previewLink || "hello";
              const title = item.volumeInfo?.title;
              const url = item.volumeInfo?.imageLinks?.thumbnail || coverpage;
              const desc = item.volumeInfo?.description || 'No description available';
              let author = item.volumeInfo?.authors || ['Unknown author'];
              author = author.join(', ');

              return (
                <Bookcard id={id} preview={preview} title={title} url={url} desc={desc} author={author} index={index} />
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home2;