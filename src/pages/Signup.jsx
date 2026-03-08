import React from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useUserContext } from "../context/userContextProvider";
const Signup = () => {
  const {Email, setEmail, Password, setPassword, Username, setUsername} = useUserContext();
  console.log(Email)
  const data = {name : Username,
          email : Email,
       password : Password}
    const navigate = useNavigate();
  const handleSignUp = async () => {
     try {
        const res = await axios.post("http://localhost:8000/api/users/signup", data);

        if(res){
            console.log("signup success");
            localStorage.setItem("accessToken", res.data.accessToken)
            localStorage.setItem("refreshToken", res.data.refreshToken)
            navigate('/');
        }
        console.log(res);
     } catch (error) {
        console.log(error);
        console.log(error.response || error.message);
     }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">
      
      <div className="bg-white/90 backdrop-blur-md shadow-xl rounded-2xl p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Start your AI journaling journey ✨
        </p>

        <form className="space-y-4">

          <input
            value={Username}
            onChange={(e)=>{
                setUsername(e.target.value);
            }}
            type="text"
            placeholder="Enter your name"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />

          <input
            value={Email}
            onChange={(e)=>{
                setEmail(e.target.value);
            }}
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />

          <input
            value={Password}
            onChange={(e)=>{
                setPassword(e.target.value);
            }}
            type="password"
            placeholder="Enter your password"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />

          <button
            onClick={(e)=>{
                e.preventDefault();
                handleSignUp();
            }}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Sign Up
          </button>

        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link to='/login' className="text-indigo-600 font-semibold cursor-pointer">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;