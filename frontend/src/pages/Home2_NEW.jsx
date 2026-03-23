import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiArrowRight, FiTrendingUp, FiZap } from "react-icons/fi";
import Navbar from '../components/Navbar';
import Bookcard from '../components/Bookcard';
import './Home.css';

const Home2 = () => {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('search');
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate('/login');
    } else {
      const userId = localStorage.getItem("userId");
      fetch(`http://localhost:1500/api/user/search/get/${userId}`)
        .then(response => response.json())
        .then(data => {
          if (data.length > 0) {
            const lastQuery = data[data.length - 1].query;
            fetch(`https://www.googleapis.com/books/v1/volumes?q=${lastQuery}&key=AIzaSyBUJQxwz5YlFcrb9WRncLNs7mxQ1jg6Dws`)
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
    if (storedBooks) {
      try {
        setBooks(JSON.parse(storedBooks));
      } catch (error) {
        console.error("Error parsing books:", error);
      }
    }
  }, []);

  const findbook = async () => {
    if (!query.trim()) {
      alert("Please enter a search term");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&key=AIzaSyBUJQxwz5YlFcrb9WRncLNs7mxQ1jg6Dws`);
      const data = await response.json();
      const items = data.items || [];
      setBooks(items);
      localStorage.setItem("books", JSON.stringify(items));

      const userId = localStorage.getItem("userId");
      await fetch('http://localhost:1500/api/user/search/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, query })
      });

      let searchHistory = JSON.parse(localStorage.getItem("searchHistory")) || [];
      searchHistory.push(query);
      localStorage.setItem("searchHistory", JSON.stringify(searchHistory));

      setActiveTab('results');
    } catch (error) {
      console.error(error);
      alert("Error searching books");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      findbook();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Navbar />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
              Discover Your Next <span className="bg-gradient-to-r from-yellow-300 to-pink-200 bg-clip-text text-transparent">Great Book</span>
            </h1>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto">
              Search millions of books, save your favorites, and get AI-powered recommendations
            </p>
          </div>

          {/* Search Bar */}
          <div className="flex gap-3 mb-6">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Search by book title, author, or genre..."
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-300 shadow-lg transition duration-300"
              />
            </div>
            <button
              onClick={findbook}
              disabled={loading}
              className="px-8 py-4 bg-white text-purple-600 font-bold rounded-xl hover:bg-yellow-300 transition duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin">⏳</div>
                  Searching...
                </>
              ) : (
                <>
                  <FiSearch size={20} />
                  Search
                </>
              )}
            </button>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap gap-3 justify-center">
            {['Fiction', 'Science', 'Mystery', 'Romance', 'Fantasy'].map((genre) => (
              <button
                key={genre}
                onClick={() => {
                  setQuery(genre);
                  setTimeout(() => findbook(), 100);
                }}
                className="px-4 py-2 rounded-full bg-white bg-opacity-20 text-white hover:bg-opacity-40 transition duration-300 text-sm font-semibold border border-white border-opacity-30"
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-300">
          <button
            onClick={() => setActiveTab('search')}
            className={`px-6 py-3 font-semibold transition duration-300 flex items-center gap-2 ${
              activeTab === 'search'
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <FiSearch size={20} />
            Search Results
          </button>
          {recommendations.length > 0 && (
            <button
              onClick={() => setActiveTab('recommendations')}
              className={`px-6 py-3 font-semibold transition duration-300 flex items-center gap-2 ${
                activeTab === 'recommendations'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <FiTrendingUp size={20} />
              Recommended
            </button>
          )}
        </div>

        {/* Results Section */}
        {activeTab === 'search' && (
          <div>
            {books.length > 0 ? (
              <>
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    Search Results
                  </h2>
                  <p className="text-gray-600">Found {books.length} books for "{query}"</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {books.slice(0, 20).map((book, index) => (
                    <Bookcard
                      key={index}
                      index={index}
                      id={book.id}
                      title={book.volumeInfo?.title || "Unknown"}
                      author={book.volumeInfo?.authors?.[0] || "Unknown Author"}
                      desc={book.volumeInfo?.description || "No description available"}
                      url={book.volumeInfo?.imageLinks?.thumbnail || "https://via.placeholder.com/200x300?text=No+Image"}
                      preview={book.volumeInfo?.previewLink || "#"}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-16">
                <FiZap size={64} className="mx-auto text-gray-300 mb-4" />
                <p className="text-xl text-gray-600 mb-2">Start searching for books</p>
                <p className="text-gray-500">Use the search bar above to find your favorite books</p>
              </div>
            )}
          </div>
        )}

        {/* Recommendations Section */}
        {activeTab === 'recommendations' && recommendations.length > 0 && (
          <div>
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                <FiTrendingUp className="text-purple-600" />
                Recommended For You
              </h2>
              <p className="text-gray-600">Based on your search history</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendations.slice(0, 20).map((book, index) => (
                <Bookcard
                  key={index}
                  index={index}
                  id={book.id}
                  title={book.volumeInfo?.title || "Unknown"}
                  author={book.volumeInfo?.authors?.[0] || "Unknown Author"}
                  desc={book.volumeInfo?.description || "No description available"}
                  url={book.volumeInfo?.imageLinks?.thumbnail || "https://via.placeholder.com/200x300?text=No+Image"}
                  preview={book.volumeInfo?.previewLink || "#"}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Features Section */}
      <div className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Why BookCMS?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-xl border border-blue-200">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Millions of Books</h3>
              <p className="text-gray-600">Access millions of books from Google Books Database</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-xl border border-purple-200">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Save Favorites</h3>
              <p className="text-gray-600">Keep track of books you love and want to read</p>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-8 rounded-xl border border-yellow-200">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">AI Chatbot</h3>
              <p className="text-gray-600">Get personalized book recommendations from our AI</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home2;
