
import React, { useState } from 'react';
import api from '../lib/axios';

const formatAIResponse = (text) => {
  if (!text) return '';

  return text
    .replace(/\\#/g, '#')
    .replace(/\\\*/g, '*')
    .replace(/&#x20;/g, ' ')
    .replace(/\\---/g, '---')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/^\*\s+/gm, '• ')
    .replace(/^\-\s+/gm, '• ')
    .trim();
};

const Dashboard = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: 'model',
      text: 'Hello! I am your AI Assistant. Ask me anything. How can I help you today?'
    }
  ]);

  const handleSend = async (e) => {
    e.preventDefault();

    const message = input.trim();

    if (!message || loading) return;

    const previousMessages = messages;

    setMessages(prev => [
      ...prev,
      { role: 'user', text: message }
    ]);

    setInput('');
    setLoading(true);

    try {
      const response = await api.post('/api/ai/summarize', {
        message,
        history: previousMessages
      });

      setMessages(prev => [
        ...prev,
        {
          role: 'model',
          text: formatAIResponse(response.data.reply)
        }
      ]);

    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          role: 'model',
          text: error.response?.data?.message ||
            'Unable to generate response. Please try again.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      <h1 className="text-3xl font-bold mb-2 text-gray-800">
        Dashboard
      </h1>

      <p className="text-gray-500 mb-6">
        Welcome to Inventory Management System
      </p>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h3 className="text-gray-500">Total Products</h3>
          <h2 className="text-2xl font-bold text-gray-800">1200</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h3 className="text-gray-500">Total Stock</h3>
          <h2 className="text-2xl font-bold text-gray-800">3500</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h3 className="text-gray-500">Total Suppliers</h3>
          <h2 className="text-2xl font-bold text-gray-800">180</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h3 className="text-gray-500">Low Stock Items</h3>
          <h2 className="text-2xl font-bold text-gray-800">25</h2>
        </div>

      </div>

      {/* AI Chatbot */}
      <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

        <div className="bg-blue-600 text-white p-5">
          <h2 className="text-xl font-bold">
            AI Chat Assistant
          </h2>
          <p className="text-sm text-blue-100 mt-1">
            Chat with your AI assistant
          </p>
        </div>

        <div className="p-5 h-96 overflow-y-auto bg-gray-50 space-y-4">

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.role === 'user'
                  ? 'justify-end'
                  : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[85%] p-4 rounded-2xl ${
                  message.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-sm'
                    : 'bg-white text-gray-800 border border-gray-200 rounded-bl-sm shadow-sm'
                }`}
              >
                <p className="text-xs font-semibold mb-2 opacity-70">
                  {message.role === 'user' ? 'You' : 'AI Assistant'}
                </p>

                <div className="text-sm whitespace-pre-wrap leading-7">
                  {message.text}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-200 p-4 rounded-2xl text-sm text-gray-500">
                AI is typing...
              </div>
            </div>
          )}

        </div>

        <form onSubmit={handleSend} className="p-4 border-t border-gray-200 flex gap-3">

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything..."
            className="flex-1 border border-gray-300 rounded-full px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          />

          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold px-6 py-3 rounded-full transition"
          >
            Send
          </button>

        </form>

      </div>

    </div>
  );
};

export default Dashboard;
