import React, { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { userDataContext } from '../context/UserContext';

const Profile = () => {

  const [data, setData] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { setUserData } = useContext(userDataContext);

  useEffect(() => {
    const FetchData = async () => {
      try {
        let res = await axios.get(`${import.meta.env.VITE_BASE_URL}/user/profile`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });

        setData(res.data);
        setUserData(res.data);

        console.log(res);
      } catch (error) {
        const err = error.response;
        console.log(error)
        console.log(err);
        setError(err);
      }
    }
    FetchData();
  }, []);

  const logout = async () => {
    await axios.get(`${import.meta.env.VITE_BASE_URL}/user/profile`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
    });
    localStorage.setItem("token", "");
    navigate("/login");
  };

  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const user = {
    name: "Alex Designer",
    username: "@alex_designs",
    email: "alex.designer@example.com",
    initials: "AD",
    role: "Web Developer",
    joined: "March 2024"
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-50">

      {error && (<div className='text-red-600 font-bold text-center h-screen w-screen text-9xl'>{error}</div>)}

      {/* Background Color Wash with Parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-200/40 mix-blend-multiply filter blur-3xl transition-transform duration-300 ease-out"
          style={{ transform: `translate(${offset.x * 1.5}px, ${offset.y * 1.5}px)` }}
        />
        <div
          className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-indigo-200/40 mix-blend-multiply filter blur-3xl transition-transform duration-300 ease-out"
          style={{ transform: `translate(${offset.x * -1}px, ${offset.y * -1}px)` }}
        />
        <div
          className="absolute top-[30%] left-[30%] w-[35vw] h-[35vw] rounded-full bg-slate-300/40 mix-blend-multiply filter blur-3xl transition-transform duration-300 ease-out"
          style={{ transform: `translate(${offset.x * 0.5}px, ${offset.y * -0.5}px)` }}
        />
      </div>

      {/* Profile Card (Foreground) */}
      <div className="relative z-10 w-full max-w-md p-8 sm:p-10 mx-4 bg-white/70 backdrop-blur-xl border border-white/40 rounded-4xl shadow-2xl flex flex-col items-center text-center">

        {/* Avatar */}
        <div className="w-24 h-24 mb-6 rounded-full bg-linear-to-tr from-zinc-800 to-zinc-600 text-white flex items-center justify-center text-3xl font-light shadow-lg shadow-zinc-800/20 ring-4 ring-white/50">
          {data?.username?.charAt(0).toUpperCase()}
        </div>

        {/* User Info */}
        <div className="mb-8 w-full">
          <h2 className="text-2xl font-medium text-zinc-800 tracking-tight">{data.name}</h2>
          <p className="text-sm font-medium text-zinc-500 mt-1">{data.username}</p>

          <div className="mt-6 inline-flex flex-col items-center px-6 py-4 rounded-2xl bg-white/50 border border-zinc-200/50 w-full">
            <span className="text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-1">Email Address</span>
            <span className="text-zinc-800">{data.email}</span>
          </div>
        </div>

        {/* Additional Stats/Details */}
        <div className="w-full grid grid-cols-2 gap-4 mb-8">
          <div className="p-4 rounded-2xl bg-white/50 border border-zinc-200/50">
            <p className="text-xs text-zinc-500 mb-1">Role</p>
            <p className="text-sm font-medium text-zinc-800">Web Developer</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/50 border border-zinc-200/50">
            <p className="text-xs text-zinc-500 mb-1">Joined</p>
            <p className="text-sm font-medium text-zinc-800">March 2024</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full space-y-3">
          <Link to="/editprofile">
            <button className="w-full py-3 px-4 rounded-xl text-white bg-zinc-800 hover:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900 transition-all font-medium shadow-lg shadow-zinc-800/20">
              Edit Profile
            </button>
          </Link>
          <button className="w-full py-3 px-4 rounded-xl text-zinc-700 bg-white hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-200 border border-zinc-200 transition-all font-medium"
            onClick={logout}
          >
            Sign Out
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;  