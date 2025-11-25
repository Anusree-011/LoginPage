
import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Register = () => {
    const navigate = useNavigate();
    const[user,setUser] = React.useState("");
    const[password,setPassword] = React.useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
         const userData = {name: user,password,role: "employee"};
        console.log('Sending data:', userData);
        axios.post("http://localhost:3000/login", userData)
        .then(result=>{
            console.log(result);
            navigate('/login');

        })
        .catch(err=>{
            console.error(err);
        })
    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-sm bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
                LOGIN
        </h2>

        <form 
        onSubmit={handleSubmit}
         className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Username"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e)=>setUser(e.target.value)}
            />
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>

        

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all duration-200"
          >
           Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
