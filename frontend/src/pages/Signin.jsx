import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from "../components/Footer";
import Button from "../components/Button";
import Header from "../components/Header";
import InputBox from "../components/InputBox";
import SubHeader from "../components/SubHeader";
import axios from 'axios';

export function Signin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    return <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
        <div className="w-full max-w-md">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <Header label={"Welcome Back"} />
                    <SubHeader label={"Enter your credentials to access your account"}/>
                </div>
                <InputBox 
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder='Enter your email' 
                    label={'Email'}
                />
                <InputBox 
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password" 
                    label={'Password'}
                />
                <div className="pt-6">
                    <Button 
                        onClick={async () => {
                            try {
                                const response = await axios.post("http://localhost:3000/api/v1/user/signin", {
                                    username,
                                    password
                                });
                                localStorage.setItem("token", response.data.token);
                                navigate("/dashboard");
                            } catch (error) {
                                alert(error.response?.data?.message || 'Signin failed');
                            }
                        }} 
                        label={'Sign In'} 
                    />
                </div>
                <Footer label={"Don't have an account?"} text={'Sign up'} linkTo={'/signup'} />
            </div>
        </div>
    </div>
}