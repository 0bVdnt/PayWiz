import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Header from '../components/Header';
import InputBox from '../components/InputBox';
import SubHeader from '../components/SubHeader';
import axios from 'axios';

export function Signup() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const navigate = useNavigate();

    return <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
        <div className="w-full max-w-md">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                        </svg>
                    </div>
                    <Header label={"Create Account"} />
                    <SubHeader label={"Enter your information to create a new account"} />
                </div>
                <InputBox onChange={e => {
                    setFirstName(e.target.value);
                }} placeholder="Enter your first name" label={"First Name"} />
                <InputBox onChange={(e) => {
                    setLastName(e.target.value);
                }} placeholder="Enter your last name" label={"Last Name"} />
                <InputBox onChange={e => {
                    setUsername(e.target.value);
                }} placeholder="Enter your email" label={"Email"} />
                <InputBox onChange={(e) => {
                    setPassword(e.target.value)
                }} placeholder="Create a password" label={"Password"} />
                <div className="pt-6">
                    <Button onClick={async () => {
                        try {
                            const response = await axios.post("http://localhost:3000/api/v1/user/signup", {
                                username,
                                firstName,
                                lastName,
                                password
                            });
                            localStorage.setItem("token", response.data.token);
                            navigate("/dashboard");
                        } catch (error) {
                            alert(error.response?.data?.message || 'Signup failed');
                        }
                    }} label={"Create Account"} />
                </div>
                <Footer label={"Already have an account?"} text={"Sign in"} linkTo={"/signin"} />
            </div>
        </div>
    </div>
}