import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react'
import axios from 'axios';
import { userDataContext } from '../context/UserContext';

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [err1, setErr1] = useState("");

  const navigate = useNavigate();
  const { setUserData } = useContext(userDataContext);

  const userData = { email: email, password: password };

  let submitForm = async () => {
    console.log("Form Submited");
    console.log(userData);

    try {
      let response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/user/login`,
        userData,
      );

      if (response.status === 200) {
        const data = response.data;

        localStorage.setItem("token", data.token);
        navigate("/profile");
        console.log("login sucessfully");
        setUserData(data.user);
        console.log("data: ", data.user);
      }

      setPassword("");
      setEmail("");
    } catch (error) {
      let err = error.response?.data?.error;
      setError(err);
      console.log(error);


      let err1 = error.response?.data?.message;
      setErr1(err1);
    }

  }


return (
  <div className="relative min-h-screen flex items-center justify-center overflow-hidden animate-wash">
    {/* Parallax Decorative Elements */}
    <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-gray-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
    <div className="absolute bottom-[-10%] right-[-10%] w-72 h-72 bg-slate-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>

    {/* Login Card */}
    <div className="relative w-full max-w-md px-6 py-12 bg-white/60 backdrop-blur-lg border border-white/20 shadow-xl rounded-2xl sm:px-10 mx-4">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-light text-gray-800 tracking-tight">Welcome Back</h1>
        <p className="text-sm text-gray-500 mt-2">Please enter your details to sign in.</p>
      </div>

      <form className="space-y-6" 
        onSubmit={(e) => {
          e.preventDefault();
          submitForm();
        }}
      >

        {error && <div>
          {error.map((val, index) => {
            return <p key={index} className='bg-red-50 text-red-400 text-sm p-2 text-center rounded-xl'>
              {val.msg}</p>
          })}
        </div>}


        {err1 && (
          <p className='bg-red-50 text-red-400 text-sm p-2 text-center rounded-xl'>
            {err1}</p>
        )}


        <div>
          <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
            Email Address
          </label>
          <input
            type="email"
            name='email'
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent transition-all duration-300"
            placeholder="name@company.com"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
            Password
          </label>
          <input
            type="password"
            name='password'
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent transition-all duration-300"
            placeholder="••••••••"
            required
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center text-gray-500">
            <input type="checkbox" className="rounded border-gray-300 text-gray-800 focus:ring-gray-800 mr-2" />
            Remember me
          </label>
          <a href="#" className="text-gray-800 hover:underline font-medium">Forgot password?</a>
        </div>

        <button
          type="submit"
          className="w-full py-3 px-4 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transform active:scale-[0.98] transition-all duration-200 shadow-lg shadow-gray-200"
        >
          Sign In
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-8">
        Don't have an account?
        <Link to="/joinus" className="text-gray-800 hover:underline font-medium ml-1">Join Us</Link>
      </p>
    </div>
  </div>
);
};

export default Login;