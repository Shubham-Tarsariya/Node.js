import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { userDataContext } from '../context/userContext';


const JoinUs = () => {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const {setUserdata } = useContext(userDataContext);

    async function SubmitForm() {
        console.log("Form Submitted");

        let UserData = { username: username, email: email, password: password };

        try{
          let response = await axios.post(`${import.meta.env.VITE_BASE_URL}/user/register`, UserData);

          if(response.status === 200){
            const data = response.data;

            setUserdata(data.user);
            localStorage.setItem("token", data.token);
            console.log(data);
            navigate("/profile");
          }
        } catch (error){
          let err = error.response?.data?.errors;
          setError(err);
          console.log(error.response?.data.errors);
        }
        
        setEmail("");
        setPassword("");
        setUsername("");
    }


  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden animate-wash">
      {/* Decorative Parallax Blobs */}
      <div className="absolute top-[-15%] right-[-5%] w-96 h-96 bg-slate-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-gray-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>

      {/* Sign Up Card */}
      <div className="relative w-full max-w-lg px-6 py-10 bg-white/40 backdrop-blur-xl border border-white/30 shadow-2xl rounded-3xl sm:px-12 mx-4 transition-all duration-500">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-extralight text-gray-900 tracking-tighter">Join Us</h2>
          <p className="text-gray-500 mt-3 font-light">Create your account to get started.</p>
        </div>

        <form className="space-y-5" onSubmit={(e) => {
            e.preventDefault(SubmitForm());
        }}>

          {error && <div>
              {error.map((val, index) => {
                return <p key={index} className='bg-red-50 text-red-400 text-sm p-2 text-center rounded-xl'>
                  {val.msg}</p>
              })}

            </div>}

          {/* Username Field */}
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest ml-1 mb-2">
              Username
            </label>
            <input
              type="text"
              placeholder="Username"
              name='username'
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
              }}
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
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              className="w-full px-5 py-4 bg-white/60 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:bg-white transition-all duration-300 placeholder:text-gray-300"
              required
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest ml-1 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              name='password'
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              className="w-full px-5 py-4 bg-white/60 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:bg-white transition-all duration-300 placeholder:text-gray-300"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-4 py-4 bg-gray-900 text-white font-semibold rounded-2xl hover:bg-black hover:shadow-xl active:scale-[0.97] transition-all duration-300"
          >
            Create Account
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-500">
            Already a member? 
            <Link to="/login" className="ml-2 text-gray-900 font-semibold hover:underline decoration-1 underline-offset-4">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default JoinUs;