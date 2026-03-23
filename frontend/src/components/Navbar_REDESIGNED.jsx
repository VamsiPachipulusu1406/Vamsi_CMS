import React, { useState } from "react";
import { Link } from "react-router-dom";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import { useNavigate } from "react-router-dom";
import { FiHome, FiHeart, FiUser, FiLogOut, FiMessageCircle, FiBook } from "react-icons/fi";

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
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-2xl relative z-50">
      {/* Navbar container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-white text-3xl font-bold tracking-wider hover:text-pink-200 transition duration-300 flex items-center gap-2"
          >
            <FiBook size={32} />
            BookCMS
          </Link>

          {/* Hamburger Icon for Mobile */}
          <button
            onClick={toggleHam}
            className="lg:hidden text-white hover:text-pink-200 transition duration-300"
          >
            {hamOpen ? <RxCross2 size={28} /> : <RxHamburgerMenu size={28} />}
          </button>

          {/* Links for large screens */}
          <div className="hidden lg:flex space-x-2 items-center">
            <Link
              to="/"
              className="text-white hover:text-pink-200 px-3 py-2 rounded-lg transition duration-300 flex items-center gap-1 hover:bg-white hover:bg-opacity-20"
            >
              <FiHome size={18} />
              Home
            </Link>

            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className="text-white hover:text-pink-200 px-3 py-2 rounded-lg transition duration-300 hover:bg-white hover:bg-opacity-20"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-white text-purple-600 hover:bg-pink-100 px-4 py-2 rounded-lg font-semibold transition duration-300 shadow-lg"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/chatbot"
                  className="text-white hover:text-pink-200 px-3 py-2 rounded-lg transition duration-300 flex items-center gap-1 hover:bg-white hover:bg-opacity-20"
                >
                  <FiMessageCircle size={18} />
                  Chat
                </Link>
                <Link
                  to="/favourites"
                  className="text-white hover:text-pink-200 px-3 py-2 rounded-lg transition duration-300 flex items-center gap-1 hover:bg-white hover:bg-opacity-20"
                >
                  <FiHeart size={18} />
                  Favorites
                </Link>

                {/* Dropdown for logged-in user */}
                <div className="relative ml-4">
                  <button
                    onClick={toggleDropdown}
                    className="text-white hover:text-pink-200 px-4 py-2 rounded-lg transition duration-300 flex items-center gap-2 hover:bg-white hover:bg-opacity-20 font-semibold"
                  >
                    <FiUser size={18} />
                    {userName ? userName.split(" ")[0] : "User"}
                  </button>
                  {dropdownOpen && (
                    <ul className="absolute bg-white text-gray-800 mt-2 right-0 w-48 rounded-lg shadow-2xl overflow-hidden border border-gray-200 z-50">
                      <li>
                        <Link
                          to="/profile"
                          className="flex items-center gap-2 px-4 py-3 hover:bg-gray-100 transition duration-200 border-b border-gray-100"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <FiUser size={18} />
                          Profile
                        </Link>
                      </li>
                      <li>
                        <button
                          className="flex items-center gap-2 px-4 py-3 hover:bg-red-50 transition duration-200 w-full text-left text-red-600 font-semibold"
                          onClick={() => {
                            logout();
                            setDropdownOpen(false);
                          }}
                        >
                          <FiLogOut size={18} />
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
        <div className="lg:hidden bg-gradient-to-b from-purple-600 to-pink-600 shadow-2xl text-white border-t border-white border-opacity-20">
          <ul className="flex flex-col space-y-2 p-4">
            <li>
              <Link
                to="/"
                className="flex items-center gap-2 px-4 py-3 hover:bg-white hover:bg-opacity-20 rounded-lg transition duration-300"
                onClick={toggleHam}
              >
                <FiHome size={18} />
                Home
              </Link>
            </li>

            {!isLoggedIn ? (
              <>
                <li>
                  <Link
                    to="/login"
                    className="flex items-center gap-2 px-4 py-3 hover:bg-white hover:bg-opacity-20 rounded-lg transition duration-300"
                    onClick={toggleHam}
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    className="flex items-center gap-2 px-4 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-pink-100 transition duration-300"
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
                    className="flex items-center gap-2 px-4 py-3 hover:bg-white hover:bg-opacity-20 rounded-lg transition duration-300"
                    onClick={toggleHam}
                  >
                    <FiMessageCircle size={18} />
                    Chat
                  </Link>
                </li>
                <li>
                  <Link
                    to="/favourites"
                    className="flex items-center gap-2 px-4 py-3 hover:bg-white hover:bg-opacity-20 rounded-lg transition duration-300"
                    onClick={toggleHam}
                  >
                    <FiHeart size={18} />
                    Favorites
                  </Link>
                </li>
                <li>
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 px-4 py-3 hover:bg-white hover:bg-opacity-20 rounded-lg transition duration-300"
                    onClick={toggleHam}
                  >
                    <FiUser size={18} />
                    Profile
                  </Link>
                </li>
                <li>
                  <button
                    className="flex items-center gap-2 px-4 py-3 hover:bg-red-500 hover:bg-opacity-50 rounded-lg transition duration-300 w-full text-left font-semibold"
                    onClick={() => {
                      logout();
                      toggleHam();
                    }}
                  >
                    <FiLogOut size={18} />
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
