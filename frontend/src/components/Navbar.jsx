import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [hamOpen, setHamOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("token");
  const userName = localStorage.getItem("userName");

  const toggleHam = () => {
    setHamOpen((prev) => !prev);
  };

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 shadow-lg fixed w-full top-0 z-50 mb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-white text-2xl font-bold">
            BookCMS
          </Link>

          {/* Hamburger Icon for Mobile */}
          <button
            onClick={toggleHam}
            className="lg:hidden text-white hover:text-gray-200"
          >
            {hamOpen ? "✕" : "☰"}
          </button>

          {/* Links for large screens */}
          <div className="hidden lg:flex space-x-4 items-center">
            <Link to="/" className="text-white hover:text-gray-200 px-3 py-2">
              Home
            </Link>

            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className="text-white hover:text-gray-200 px-3 py-2"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-white text-blue-600 px-4 py-2 rounded font-semibold hover:bg-gray-100"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/chatbot"
                  className="text-white hover:text-gray-200 px-3 py-2"
                >
                  Chat
                </Link>
                <Link
                  to="/favourites"
                  className="text-white hover:text-gray-200 px-3 py-2"
                >
                  Favorites
                </Link>

                {/* Dropdown for logged-in user */}
                <div className="relative ml-4">
                  <button
                    onClick={toggleDropdown}
                    className="text-white hover:text-gray-200 px-3 py-2 font-semibold"
                  >
                    {userName ? userName.split(" ")[0] : "User"} ▼
                  </button>
                  {dropdownOpen && (
                    <ul className="absolute bg-white text-gray-800 mt-2 right-0 w-32 rounded shadow-lg">
                      <li>
                        <Link
                          to="/profile"
                          className="block px-4 py-2 hover:bg-gray-100"
                          onClick={() => setDropdownOpen(false)}
                        >
                          Profile
                        </Link>
                      </li>
                      <li>
                        <button
                          className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 font-semibold"
                          onClick={() => {
                            logout();
                            setDropdownOpen(false);
                          }}
                        >
                          Logout
                        </button>
                      </li>
                    </ul>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {hamOpen && (
        <div className="lg:hidden bg-blue-700 text-white border-t border-blue-500">
          <ul className="flex flex-col space-y-2 p-4">
            <li>
              <Link
                to="/"
                className="block px-3 py-2 hover:bg-blue-600 rounded"
                onClick={toggleHam}
              >
                Home
              </Link>
            </li>

            {!isLoggedIn ? (
              <>
                <li>
                  <Link
                    to="/login"
                    className="block px-3 py-2 hover:bg-blue-600 rounded"
                    onClick={toggleHam}
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    className="block px-3 py-2 bg-white text-blue-600 rounded font-semibold"
                    onClick={toggleHam}
                  >
                    Sign Up
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    to="/chatbot"
                    className="block px-3 py-2 hover:bg-blue-600 rounded"
                    onClick={toggleHam}
                  >
                    Chat
                  </Link>
                </li>
                <li>
                  <Link
                    to="/favourites"
                    className="block px-3 py-2 hover:bg-blue-600 rounded"
                    onClick={toggleHam}
                  >
                    Favorites
                  </Link>
                </li>
                <li>
                  <Link
                    to="/profile"
                    className="block px-3 py-2 hover:bg-blue-600 rounded"
                    onClick={toggleHam}
                  >
                    Profile
                  </Link>
                </li>
                <li>
                  <button
                    className="block w-full text-left px-3 py-2 hover:bg-red-600 rounded font-semibold"
                    onClick={() => {
                      logout();
                      toggleHam();
                    }}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
