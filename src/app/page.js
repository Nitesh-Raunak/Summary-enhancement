"use client"
import { useState } from "react";

export default function Home() {

    const [message, setMessage] = useState("");
    // Renamed from 'response' to 'chatResponse' to avoid collision
    const [chatResponse, setChatResponse] = useState(""); 
    const [loading, setLoading] = useState(false);
    
    const handleChat = async () => {
        if (!message.trim()) return;

        setLoading(true);
        setChatResponse(""); 

        try {
            // *** THE DEFINITIVE FIX: Use the correct folder path, no 'route.js' ***
            const apiResponse = await fetch("/api/gemini", { 
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify({ message })
            });

            // Handle non-200 status codes
            if (!apiResponse.ok) {
                // Try to read error message from server response
                const errorData = await apiResponse.json().catch(() => ({ error: 'Unknown server error' }));
                throw new Error(`API Error (${apiResponse.status}): ${errorData.error || 'Check server logs.'}`);
            }

            // Await the JSON parsing
            const data = await apiResponse.json(); 
            
            setChatResponse(data.response); 
            setMessage(""); 

        } 
        catch (error) {
            console.error("Fetch error:", error);
            setChatResponse("Error: " + error.message);
        }

        setLoading(false);
    }

    return (
        <div className="min-h-screen p-8 sm:p-20 bg-gray-50 flex flex-col items-center">
            <h1 className="text-3xl font-bold text-violet-700 mb-8 mt-4">
                Gemini Chat Interface
            </h1>

            <div className="w-full max-w-xl bg-white p-6 rounded-xl shadow-2xl border border-violet-200">
                <p className="text-sm font-medium text-gray-600 mb-2">
                    Enter your message for the AI:
                </p>
                <textarea 
                    value={message} 
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder='Ask Gemini a question...'
                    rows={5}
                    className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:ring-violet-500 focus:border-violet-500 transition duration-150 resize-none"
                    disabled={loading}
                />
                
                <button 
                    onClick={handleChat}
                    disabled={loading || !message.trim()}
                    className={`w-full py-3 px-4 font-semibold rounded-lg transition duration-300 ${
                        loading || !message.trim()
                            ? "bg-violet-300 cursor-not-allowed"
                            : "bg-violet-600 hover:bg-violet-700 text-white shadow-md hover:shadow-lg"
                    }`}
                >
                    {loading ? "Thinking..." : "Chat with Gemini"}
                </button>
            </div>

            {chatResponse && (
                <div className="w-full max-w-xl mt-8 p-6 bg-violet-50 text-gray-800 rounded-xl shadow-inner border border-violet-300">
                    <h3 className="text-lg font-semibold mb-2 text-violet-700">AI Response:</h3>
                    <div className="whitespace-pre-wrap text-sm leading-relaxed">
                        {chatResponse}
                    </div>
                </div>
            )}
            
        </div>
    );
}
