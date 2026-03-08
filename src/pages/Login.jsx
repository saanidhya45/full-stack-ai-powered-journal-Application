import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUserContext } from "../context/userContextProvider";
import axios from "axios";


const Login = () => {
 
     const {Email, setEmail, Password, setPassword} = useUserContext();
    
     const credential = {email : Email, password : Password};

     const navigate = useNavigate();

     const handleUserLogin = async () => {
        try {
            const res = await axios.post("http://localhost:8000/api/users/login", credential);

            if(res.data){
                console.log('signin success')
                localStorage.setItem("accessToken", res.data.accessToken);
                localStorage.setItem("refreshToken", res.data.refreshToken);
                navigate('/')
            }
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
     }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
             value={Email}
             onChange={(e) => {
                setEmail(e.target.value);
             }}
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
                value={Password}
                onChange={(e)=>{
                    setPassword(e.target.value);
                }}
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={(e)=>{
                e.preventDefault()
                handleUserLogin()
            }}
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          Don’t have an account?{" "}
          <Link to='/signup' className="text-blue-600 cursor-pointer hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;