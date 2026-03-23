import React from 'react';
import { FaRegUserCircle } from "react-icons/fa";
import { useState } from 'react';
import { registration } from '../services/authservice.js';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';

const Signup = () => {
  const navigate = useNavigate();
  const [userdetails, setUserdetails] = useState({});
  const [alldetails, setAlldetails] = useState(true);
  const [error, setError] = useState();

  // input handling function
  const handlechange = (e) => {
    setUserdetails({ ...userdetails, [e.target.name]: e.target.value });
  };

  // submission logic
  const handlesubmit = async (e) => {
    e.preventDefault();
    if (!userdetails.name || !userdetails.email || !userdetails.password) {
      setUserdetails({ ...userdetails });
      setError("Please enter all fields!");
    } else {
      setError("");
      try {
        const res = await registration(userdetails);
        const data = await res.json();
        alert(data.message);
        if (data.users) {
          navigate("/login");
        }
      } catch (error) {
        alert(error.message);
      }
    }
  };

  return (
    <>
      <Navbar />
      <div className='bg-gray-100 min-h-screen flex items-center justify-center'>
        <div className='bg-white p-8 rounded-lg shadow-lg w-full max-w-md'>
          <h1 className='text-center text-4xl mb-8 text-black'><FaRegUserCircle className='inline-block' /> Register</h1>
          <form onSubmit={handlesubmit}>
            <div className='mb-4'>
              <label htmlFor="name" className='block text-black'>Name</label>
              <input
                type="text"
                name="name"
                id="name"
                className='w-full rounded-md border-2 bg-gray-100 outline-none border-gray-300 p-2 text-black'
                onChange={handlechange}
                value={userdetails.name}
              />
            </div>
            <div className='mb-4'>
              <label htmlFor="email" className='block text-black'>Email</label>
              <input
                type="email"
                name="email"
                id="email"
                className='w-full rounded-md border-2 bg-gray-100 outline-none border-gray-300 p-2 text-black'
                onChange={handlechange}
                value={userdetails.email}
              />
            </div>
            <div className='mb-4'>
              <label htmlFor="password" className='block text-black'>Password</label>
              <input
                type="password"
                name="password"
                id="password"
                className='w-full rounded-md border-2 bg-gray-100 outline-none border-gray-300 p-2 text-black'
                onChange={handlechange}
                value={userdetails.password}
              />
            </div>
            {error && <p className='mb-4 text-red-500 font-semibold'>{error}</p>}
            <button
              type="submit"
              className='w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition duration-300'
            >
              Register
            </button>
            <p className='text-center text-black mt-4'>
              <Link to={"/login"} className='hover:text-blue-500 hover:underline'>
                Already have an account? Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
};

export default Signup;
