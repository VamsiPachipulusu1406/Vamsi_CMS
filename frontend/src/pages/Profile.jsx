import React, { useEffect, useState } from 'react';
import { FaUser } from "react-icons/fa";
import Navbar from '../components/Navbar';
import { findprofile, updateprofile } from '../services/findprofile';

const Profile = () => {
  const [profileinfo, setProfileinfo] = useState({});
  const [isprofile, setIsprofile] = useState(true);

  // edit profile function
  const editprofile = () => {
    setIsprofile(false);
  };

  // handle input change
  const handlechange = (e) => {
    setProfileinfo({ ...profileinfo, [e.target.name]: e.target.value });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    const result = await updateprofile(profileinfo);
    const data = await result.json();
    if (data.updateduser) {
      alert("Update successful");
      setIsprofile(true);
    }
  };

  useEffect(() => {
    const fetchprofile = async () => {
      try {
        const result = await findprofile();
        const data = await result.json();
        const profile = data.data;
        setProfileinfo(profile);
      } catch (error) {
        console.error(error);
      }
    };
    fetchprofile();
  }, []);

  return (
    <>
      <Navbar />
      <div className='flex flex-col bg-gray-100 text-black justify-center items-center min-h-screen'>
        <FaUser className='text-8xl inline-block mt-8' />

        {isprofile ? (
          <div className='text-black text-xl mt-8 max-w-md mx-auto p-8 flex flex-col items-center justify-center bg-white rounded-lg shadow-lg'>
            <p><b>Name:</b></p>
            <p><span>{profileinfo.name}</span></p>
            <hr className='w-full my-4' />
            <p><b>Email:</b></p>
            <p><span>{profileinfo.email}</span></p>
            <button className='mt-4 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition duration-300' onClick={editprofile}>Edit</button>
          </div>
        ) : (
          <form className='w-full max-w-md mx-auto p-8 bg-white rounded-lg shadow-lg' onSubmit={handlesubmit}>
            <div className='mb-4'>
              <label htmlFor="name" className='block text-black'>Name</label>
              <input type="text" name="name" id="name" className='w-full rounded-md border-2 bg-gray-100 outline-none border-gray-300 p-2 text-black' onChange={handlechange} value={profileinfo.name} />
            </div>
            <div className='mb-4'>
              <label htmlFor="email" className='block text-black'>Email</label>
              <input type="email" name="email" id="email" className='w-full rounded-md border-2 bg-gray-100 outline-none border-gray-300 p-2 text-black' onChange={handlechange} value={profileinfo.email} />
            </div>
            <button className='w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition duration-300' type="submit">Save</button>
          </form>
        )}
      </div>
    </>
  );
};

export default Profile;
