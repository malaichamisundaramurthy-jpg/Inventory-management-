
import React, { useEffect, useState, useRef } from 'react';
import socket from '../services/socket';

const WorkspaceChat = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    useEffect(() => {
        const handleMessage = (message) => {
            setMessages((previous) => [...previous, message]);
        };

        socket.on('chat:message', handleMessage);

        return () => {
            socket.off('chat:message', handleMessage);
        };
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: 'smooth'
        });
    }, [messages]);

    const sendMessage = (e) => {
        e.preventDefault();

        if (!input.trim()) return;

        socket.emit('chat:send', input.trim());
        setInput('');
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col h-[450px]">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Workspace Chat
            </h2>

            <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                {messages.length === 0 ? (
                    <p className="text-sm text-gray-400 text-center py-8">
                        No messages yet. Start a conversation!
                    </p>
                ) : (
                    messages.map((message, index) => (
                        <div
                            key={`${message.timestamp}-${index}`}
                            className="bg-gray-50 rounded-lg p-3"
                        >
                            <p className="text-sm font-semibold text-gray-700">
                                {message.sender}
                            </p>

                            <p className="text-sm text-gray-600 mt-1 break-words">
                                {message.message}
                            </p>

                            <p className="text-xs text-gray-400 mt-1">
                                {message.timestamp
                                    ? new Date(message.timestamp).toLocaleTimeString()
                                    : ''}
                            </p>
                        </div>
                    ))
                )}

                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={sendMessage} className="flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a message..."
                    maxLength={1000}
                    className="flex-1 min-w-0 border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
                >
                    Send
                </button>
            </form>
        </div>
    );
};

export default WorkspaceChat;
