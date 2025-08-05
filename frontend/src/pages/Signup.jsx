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

    return <div className="bg-slate-300 h-screen flex justify-center">
        <div className="flex flex-col justify-center">
            <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
                <Header label={"Sign up"} />
                <SubHeader label={"Enter your information to create an account"} />
                <InputBox onChange={e => {
                    setFirstName(e.target.value);
                }} placeholder="John" label={"First Name"} />
                <InputBox onChange={(e) => {
                    setLastName(e.target.value);
                }} placeholder="Doe" label={"Last Name"} />
                <InputBox onChange={e => {
                    setUsername(e.target.value);
                }} placeholder="username@mail.com" label={"Email"} />
                <InputBox onChange={(e) => {
                    setPassword(e.target.value)
                }} placeholder="pass@123" label={"Password"} />
                <div className="pt-4">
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
                    }} label={"Sign up"} />
                </div>
                <Footer label={"Already have an account?"} text={"Sign in"} linkTo={"/signin"} />
            </div>
        </div>
    </div>
}