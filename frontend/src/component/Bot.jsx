import axios from "axios";
import React from "react";
import { useRef } from "react";
import { useEffect } from "react";
import { useState } from "react";

const Bot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const [showCommands, setShowCommands] = useState(false);

  const commands = [
    "hello",
    "can we become friend",
    "how are you",
    "what is your name?",
    "who made you",
    "tell me a joke",
    "what is the time",
    "bye",
    "thank you",
    "i love you",
    "where are you from",
    "what can you do",
    "what is python",
    "what is java?",
    "tell me my friends mosi",
    "what is recursion",
    "who is prime minister of india?",
    "what is g20",
    "tell me about yourself",
    "why should we hire you",
    "what is leadership",
    "who is virat kohli",
    "what is ipl",
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    setLoading(true);
    if (!input.trim()) return;
    try {
      const res = await axios.post("http://localhost:4002/bot/v1/message", {
        text: input,
      });
      if (res.status === 200) {
        setMessages([
          ...messages,
          { text: res.data.userMessage, sender: "user" },
          { text: res.data.botMessage, sender: "bot" },
        ]);
      }
      console.log(res.data);
    } catch (error) {
      console.log("Error sending message:", error);
    }
    setInput("");
    setLoading(false);
  };
  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSendMessage();
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0d0d0d] text-white">
      {/* Navbar & Header */}
      <header className="fixed top-0 left-0 w-full border-b border-gray-800 bg-[#0d0d0d] z-10">
        <div className="container mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-lg font-bold">BotSpoof</h1>

          <button
            onClick={() => setShowCommands(!showCommands)}
            className="bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700"
          >
            Commands
          </button>
        </div>
      </header>
      {showCommands && (
        <div className="fixed top-16 right-5 bg-gray-900 border border-gray-700 rounded-lg shadow-lg p-4 z-20 w-60 max-h-80 overflow-y-auto">
          <h3 className="font-bold mb-2">Available Commands</h3>

          <ul className="space-y-2">
            {commands.map((cmd, index) => (
              <li
                key={index}
                className="cursor-pointer hover:text-green-400"
                onClick={() => {
                  setInput(cmd);
                  setShowCommands(false);
                }}
              >
                {cmd}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Chat area */}
      <main className="flex-1 overflow-y-auto pt-20 pb-24 flex items-center justify-center">
        <div className="w-full max-w-4xl mx-auto px-4 flex flex-col space-y-3">
          {messages.length === 0 ? (
            // Centered welcome message
            <div className="text-center text-gray-400 text-lg">
              👋 Hi, I'm{" "}
              <span className="text-green-500 font-semibold">BotSpoof</span>.
            </div>
          ) : (
            <>
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`px-4 py-2 rounded-xl max-w-[75%] ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white self-end"
                      : "bg-gray-800 text-gray-100 self-start"
                  }`}
                >
                  {msg.text}
                </div>
              ))}

              {loading && (
                <div className="bg-gray-700 text-gray-300 px-4 py-2 rounded-xl max-w-[60%] self-start">
                  Bot is typing...
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>
      </main>

      {/* Input & Footer */}
      <footer className="fixed bottom-0 left-0 w-full border-t border-gray-800 bg-[#0d0d0d] z-10">
        <div className="max-w-4xl mx-auto flex justify-center px-4 py-3">
          <div className="w-full flex bg-gray-900 rounded-full px-4 py-2 shadow-lg">
            <input
              type="text"
              className="flex-1 bg-transparent outline-none text-white placeholder-gray-400 px-2"
              placeholder="Ask BotSpoof..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <button
              onClick={handleSendMessage}
              className="bg-green-600 hover:bg-green-700 px-4 py-1 rounded-full text-white font-medium transition-colors"
            >
              Send
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Bot;
