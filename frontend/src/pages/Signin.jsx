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

    return <div className="bg-slate-300 h-screen flex justify-center">
        <div className="flex flex-col justify-center">
            <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
                <Header label={"Sign in"} />
                <SubHeader label={"Enter your username and password to log in to your account"}/>
                <InputBox 
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder='username@mail.com' 
                    label={'Email'}
                />
                <InputBox 
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="password@123" 
                    label={'Password'}
                />
                <div className="pt-4">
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
                        label={'Sign in'} 
                    />
                </div>
                <Footer label={"Don't have an account ?"} text={'Sign up'} linkTo={'/signup'} />
            </div>
        </div>
    </div>
}