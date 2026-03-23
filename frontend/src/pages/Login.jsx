import React from 'react';
import { FaSignInAlt } from "react-icons/fa";
import { useState } from 'react';
import { userlogin } from '../services/authservice.js';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';

const Login = () => {
  const navigate = useNavigate();
  const [userdetails, setUserdetails] = useState({});

  // input handling
  const handlechange = (e) => {
    setUserdetails({ ...userdetails, [e.target.name]: e.target.value });
  };

  // login fetch function
  const handlesubmit = async (e) => {
    e.preventDefault();
    if (!userdetails.email || !userdetails.password) {
      alert('Enter all details');
    } else {
      try {
        const res = await userlogin(userdetails);
        const data = await res.json();
        alert(data.message);
        console.log(data);
        if (data.token) {
          localStorage.clear();
          localStorage.setItem("token", data.token);
          localStorage.setItem("user", data.finduser.email);
          localStorage.setItem("username", data.finduser.name);
          localStorage.setItem("userId", data.finduser._id);
          navigate("/");
        }
      } catch (error) {
        console.log(error.message);
      }
    }
  };

  return (
    <>
      <Navbar />
      <div className='bg-gray-100 min-h-screen flex items-center justify-center'>
        <div className='bg-white p-8 rounded-lg shadow-lg w-full max-w-md'>
          <h1 className='text-center text-4xl mb-8 text-black'><FaSignInAlt className='inline-block' /> Login</h1>
          <form onSubmit={handlesubmit}>
            <div className='mb-4'>
              <label htmlFor='email' className='block text-black'>Email</label>
              <input
                type='email'
                id='email'
                name='email'
                value={userdetails.email}
                className='w-full p-2 border-2 border-gray-300 outline-none rounded-lg bg-gray-100 text-black'
                onChange={handlechange}
              />
            </div>
            <div className='mb-4'>
              <label htmlFor='password' className='block text-black'>Password</label>
              <input
                type='password'
                id='password'
                name='password'
                value={userdetails.password}
                className='w-full p-2 border-2 border-gray-300 outline-none rounded-lg bg-gray-100 text-black'
                onChange={handlechange}
              />
            </div>
            <button
              type='submit'
              className='w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition duration-300'
            >
              Login
            </button>
            <p className='text-center text-black mt-4'>
              <Link to={"/register"} className='hover:text-blue-500 hover:underline'>
                New user? Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
