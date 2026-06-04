import { useState } from "react";
import { SplineScene } from "./components/ui/splite";
import { Card } from "./components/ui/card";
import { Spotlight } from "./components/ui/spotlight";
import { AnimatedAIChat } from "./components/ui/animated-ai-chat";
import { motion, AnimatePresence } from "framer-motion";

const API_URL = "http://localhost:5000/chat";

export default function App() {
    const [page, setPage] = useState("landing");
    const [messages, setMessages] = useState([
        { from: "bot", text: "Hi! Ask me anything about AI, ML, or Deep Learning." }
    ]);
    const [isLoading, setIsLoading] = useState(false);

    const handleSendMessage = async (question) => {
        setMessages(prev => [...prev, { from: "user", text: question }]);
        setIsLoading(true);
        try {
            const res = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ question }),
            });
            const data = await res.json();
            setMessages(prev => [...prev, { from: "bot", text: data.answer }]);
        } catch {
            setMessages(prev => [...prev, { from: "bot", text: "Error: Could not reach the server." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white">
            <AnimatePresence mode="wait">

                {page === "landing" && (
                    <motion.div key="landing"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="min-h-screen flex flex-col items-center justify-center p-4">
                        <Card className="w-full max-w-5xl h-[500px] bg-black/[0.96] relative overflow-hidden">
                            <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />
                            <div className="flex h-full">
                                <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
                                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
                                        FAQ AI Chatbot
                                    </h1>
                                    <p className="mt-4 text-neutral-300 max-w-lg">
                                        Ask anything about Artificial Intelligence, Machine Learning, Deep Learning, and more. Powered by NLP similarity matching.
                                    </p>
                                    <motion.button onClick={() => setPage("chat")}
                                        whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                                        className="mt-8 w-fit px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-neutral-200 transition-colors">
                                        Start Chatting →
                                    </motion.button>
                                </div>
                                <div className="flex-1 relative">
                                    <SplineScene
                                        scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                                        className="w-full h-full"
                                    />
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                )}

                {page === "chat" && (
                    <motion.div key="chat"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="min-h-screen flex flex-col bg-[#0A0A0B]">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.05]">
                            <button onClick={() => setPage("landing")}
                                className="text-white/50 hover:text-white text-sm transition-colors">
                                ← Back
                            </button>
                            <h2 className="text-white/80 font-medium">FAQ AI Chatbot</h2>
                            <div className="w-16" />
                        </div>

                        <div className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-3 max-w-2xl w-full mx-auto">
                            {messages.map((msg, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                                    <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed
                    ${msg.from === "user"
                                            ? "bg-violet-600 text-white"
                                            : "bg-white/[0.05] text-white/90 border border-white/[0.05]"}`}>
                                        {msg.text}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="border-t border-white/[0.05] pb-4">
                            <AnimatedAIChat onSendMessage={handleSendMessage} isLoading={isLoading} />
                        </div>
                    </motion.div>
                )}

            </AnimatePresence>
        </div>
    );
}