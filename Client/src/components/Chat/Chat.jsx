import React, { useState } from 'react';
import axios from "axios";
import ReactMarkdown from "react-markdown";
import "../Main/main.css";
import { Link } from 'react-router-dom';

const Chat = () => {
    const [result, setResult] = useState("");
    const [reply, setReply] = useState("");

    const handleOnClick = async () => {
        if (!result.trim()) return;

        try {
            console.log("inside try")
            const res = await axios.post("http://localhost:4000/api/chat", {
                question: result
            });
            console.log(res)

            if (!res) return;
            setReply(res.data);
        } catch (error) {
            console.log("Something went wrong:", error);
        }
    };

    return (
        <div className="flex flex-col w-full h-full bg-white text-gray-900 ">

            {/* NAVBAR */}
            <div className="flex items-center justify-between mt-5 px-6 py-4 shadow-md bg-blue-50">
                <p className="text-2xl font-semibold">MedHelp</p>
                <img src="assets/user_icon" alt="" className="w-10 h-10 rounded-full border" />
            </div>

            {/* CHAT OUTPUT */}
            <div className="p-6 flex-1 overflow-y-auto text-gray-800 text-lg">
                <ReactMarkdown>{reply}</ReactMarkdown>
            </div>

            {/* INPUT BOX */}
            <div className="px-6 py-4 bg-gray-100 flex items-center gap-3 border-t">
                <textarea
                    className="flex-1 min-h-[70px] max-h-[150px] rounded-xl p-4 text-gray-800 border border-blue-400 focus:ring-2 focus:ring-blue-500"
                    value={result}
                    onChange={(e) => setResult(e.target.value)}
                    placeholder="Type your question..."
                />
                <button
                    onClick={handleOnClick}
                    className="px-6 py-3 bg-blue-600 text-white rounded-xl text-lg hover:bg-blue-700"
                >
                    Go
                </button>
            </div>
        </div>

    );
};

export default Chat;
