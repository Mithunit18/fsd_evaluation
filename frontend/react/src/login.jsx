import React from 'react'
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from "react-hot-toast";
import axios from "axios";

const login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassowrd] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = async () => {
        try {
            if (!email || !password) {
                toast.error("All the fields are required");
                return;
            }
            if (password != confirmPassword) {
                toast.error("Password is not matched");
                return;
            }

            const res = await axios.post("http://localhost:5000/api/login", { email, password });
            toast.success("Login Successfull");
        } catch (err) {
            toast.error("Invalid credentials");
        }

    }
    return (
        <div>
            <div>
                <h1>WelCome Back!</h1>
                <p>Email-ID:</p>
                <input
                    type="text"
                    name="name"
                    required
                    placeholder='please enter your name...'
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                />
                <p>Password</p>
                <input
                    type="password"
                    name="password"
                    required
                    placeholder='enter your password..'
                    value={password}
                    onChange={(e)=>setPassowrd(e.target.value)}
                />
                <p>Renter-Password</p>
                <input
                    type="password"
                    name="password"
                    required
                    placeholder='Re-enter your password..'
                    value={confirmPassword}
                    onChange={(e)=>setConfirmPassword(e.target.value)}
                />
                <div>
                    <button onClick={() => handleSubmit()}>login</button>
                </div>
            </div>
        </div>
    )
}

export default login