import { useSearchParams } from "react-router-dom";
import axios from 'axios';
import { useState } from "react";

export function Transfer() {
    const [searchParams] = useSearchParams();
    const id = searchParams.get('id');
    const name = searchParams.get('name');
    const [amount, setAmount] = useState(0);

    return <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
        <div className="w-full max-w-md">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Send Money</h2>
                    <p className="text-gray-600">Transfer funds securely</p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center shadow-md">
                            <span className="text-xl text-gray-700 font-semibold">{name[0].toUpperCase()}</span>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900">{name}</h3>
                            <p className="text-sm text-gray-500">Recipient</p>
                        </div>
                    </div>
                </div>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="amount">
                            Amount (₹)
                        </label>
                        <input
                            onChange={(e) => {
                                setAmount(e.target.value);
                            }}
                            type="number"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm"
                            id="amount"
                            placeholder="Enter amount"
                        />
                    </div>
                    <button 
                        onClick={async () => {
                            try {
                                const response = await axios.post("http://localhost:3000/api/v1/account/transfer", {
                                    to: id,
                                    amount: parseFloat(amount)
                                }, {
                                    headers: {
                                        Authorization: "Bearer " + localStorage.getItem("token")
                                    }
                                });
                                alert("Transfer successful!");
                                window.location.href = "/dashboard";
                            } catch (error) {
                                alert(error.response?.data?.message || 'Transfer failed');
                            }
                        }} 
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg"
                    >
                        Send Money
                    </button>
                </div>
            </div>
        </div>
    </div>
}