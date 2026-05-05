import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import UserContext, { userDataContext } from '../context/UserContext';

const Edit = () => {

  const [formData, setFormData] = useState({
    username: "",
    email: "",
  });

  const [setError] = useState("");

  const { userData } = useContext(userDataContext);

  useEffect(() => {
    if (userData) {
      setFormData({
        username: userData.username,
        email: userData.email,
      });
    }
  }, [userData]);


  const navigate = useNavigate();

  async function SubmitForm() {
    console.log("Form Submitted");

    let UserData = { username: userData.username, email: userData.email };

    try {
      let response = await axios.put(`${import.meta.env.VITE_BASE_URL}/user/update`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      if (response.status === 200) {
        navigate("/profile");
      }
    } catch (error) {
      let err = error.response;
      setError(err);
      console.log(error.response);
    }
  }

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  };


  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden animate-wash">
      {/* Decorative Parallax Blobs */}
      <div className="absolute top-[-15%] right-[-5%] w-96 h-96 bg-slate-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-gray-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>

      {/* Sign Up Card */}
      <div className="relative w-full max-w-lg px-6 py-10 bg-white/40 backdrop-blur-xl border border-white/30 shadow-2xl rounded-3xl sm:px-12 mx-4 transition-all duration-500">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-extralight text-gray-900 tracking-tighter">Edit Profile</h2>
        </div>

        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            SubmitForm();
          }}
        >

          {/* {error && <div>
              {error.map((val, index) => {
                return <p key={index} className='bg-red-50 text-red-400 text-sm p-2 text-center rounded-xl'>
                  {val.msg}</p>
              })}

            </div>} */}

          {/* Username Field */}
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest ml-1 mb-2">
              Username
            </label>
            <input
              type="text"
              placeholder="Username"
              name='username'
              value={formData.username}
              onChange={handleChange}
              className="w-full px-5 py-4 bg-white/60 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:bg-white transition-all duration-300 placeholder:text-gray-300"
              required
            />
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest ml-1 mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="hello@example.com"
              name='email'
              value={formData.email}
              onChange={handleChange}
              className="w-full px-5 py-4 bg-white/60 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:bg-white transition-all duration-300 placeholder:text-gray-300"
              required
            />
          </div>


          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-4 py-4 bg-gray-900 text-white font-semibold rounded-2xl hover:bg-black hover:shadow-xl active:scale-[0.97] transition-all duration-300">
            Edit Profile
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-500">
            Go to Back :
            <Link to="/profile" className="ml-2 text-gray-900 font-semibold hover:underline decoration-1 underline-offset-4">
              Profile
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Edit;