import { useEffect, useState } from "react";
import Button from './Button';
import axios from 'axios';
import { useNavigate } from "react-router-dom";

export function Users() {
    const [users, setUsers] = useState([]);
    const [filter, setFilter] = useState('');

    useEffect(() => {
        axios({
            url: 'http://localhost:3000/api/v1/user/search-user?filter=' + filter,
            method: 'GET',
        })
            .then((response) => setUsers(response.data.user))
            .catch((error) => {
                console.error("Failed to fetch users:", error);
            });
    }, [filter])

    return <>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100 mt-6">
            <div className="font-bold text-xl text-gray-800 mb-4">
                Users
            </div>
            <div className="mb-6">
                <div className="relative">
                    <input 
                        onChange={(e) => {
                            setFilter(e.target.value)
                        }} 
                        type='text' 
                        placeholder="Search users by name..." 
                        className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>
            </div>
            <div className="space-y-3">
                {users.map(user => <User key={user._id} user={user} />)}
            </div>
        </div>
    </>
}

function User({ user }) {
    const navigate = useNavigate();

    return <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors duration-200">
        <div className="flex items-center">
            <div className="rounded-full h-12 w-12 bg-gray-300 flex justify-center items-center mr-4 shadow-md">
                <div className="flex flex-col justify-center h-full text-xl text-gray-700 font-semibold">
                    {user.firstName[0]}
                </div>
            </div>
            <div className="flex flex-col">
                <div className="font-semibold text-gray-800">
                    {user.firstName} {user.lastName}
                </div>
                <div className="text-sm text-gray-500">
                    {user.username}
                </div>
            </div>
        </div>
        <div className="flex items-center">
            <button 
                onClick={(e) => {
                    navigate('/transfer?id=' + user._id + '&name=' + user.firstName);
                }} 
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md"
            >
                Send Money
            </button>
        </div>
    </div>
}