"use client";
import {useState, useContext} from 'react';
import InputField from '@/app/components/inputfield';
import { useRouter } from 'next/navigation';
import ProfileContext from '@/app/core/contexts/ProfileContext';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { storeInvestorData } = useContext(ProfileContext);

  const handleLogin = async() => {
    try {
      const response = await fetch("http://localhost:8000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({ email: email, password: password }),
      });

      const result = await response.json();
      console.log("Backend response:", result);
      
      if (!response.ok) {
        alert(result.message || "Login failed. Please check your credentials.");
        return;
      }

      const token = result.access || result.token || result.accessToken || result.jwt;
      if (!token) {
        console.error("No token found in response. Backend returned:", result);
        alert("Login failed: No token received");
        return;
      }

      storeInvestorData(result);
      document.cookie = `token=${token}; path=/; max-age=3600`;
      console.log("Cookie set with token:", token);
      
      router.push("/dashboard");
    } catch (error) {
      console.error("Login error:", error);
      alert(`Login failed: ${error.message}`);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <p className="text-2xl text-yellow-600 mb-6">Login</p> 

      <InputField
        placeholder="Email"
        type="email"
        inputvalue={(value) => setEmail(value)}
      />

      <InputField
        placeholder="Password"
        type="password"
        inputvalue={(value) => setPassword(value)}
      />

      <p>email: {email}</p>
      <p>password: {password}</p>

      <button
        onClick={handleLogin}
        className="bg-yellow-500 text-white px-4 py-2 rounded-md mt-4">
          Login
        </button>
    </div>
  )
}