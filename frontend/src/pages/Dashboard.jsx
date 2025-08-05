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

    return <div>
        <Appbar/>
        <div className="m-8">
            <Balance value={balance.toLocaleString()}/>
            <Users />
        </div>
    </div>
}