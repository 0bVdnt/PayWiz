import { useState, useEffect } from "react";
import Appbar from "../components/Appbar";
import Balance from "../components/Balance";
import { Users } from "../components/Users";
import axios from 'axios';

export function Dashboard() {
    const [balance, setBalance] = useState(0);

    useEffect(() => {
        const fetchBalance = async () => {
            try {
                const token = localStorage.getItem("token");
                if (!token) {
                    window.location.href = "/signin";
                    return;
                }
                
                const response = await axios.get("http://localhost:3000/api/v1/account/balance", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setBalance(response.data.balance);
            } catch (error) {
                console.error("Failed to fetch balance:", error);
                if (error.response?.status === 403) {
                    localStorage.removeItem("token");
                    window.location.href = "/signin";
                }
            }
        };

        fetchBalance();
    }, []);

    return <div className="min-h-screen bg-gray-50">
        <Appbar/>
        <div className="max-w-4xl mx-auto px-6 py-8">
            <div className="mb-8">
                <Balance value={balance.toLocaleString()}/>
            </div>
            <Users />
        </div>
    </div>
}