import { useEffect, useRef, useCallback, useState } from "react";
import { cn } from "@/lib/utils";
import {
    ImageIcon, Layout, MonitorIcon, SendIcon,
    LoaderIcon, Sparkles, Command,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function useAutoResizeTextarea({ minHeight, maxHeight }) {
    const textareaRef = useRef(null);
    const adjustHeight = useCallback((reset) => {
        const textarea = textareaRef.current;
        if (!textarea) return;
        if (reset) { textarea.style.height = `${minHeight}px`; return; }
        textarea.style.height = `${minHeight}px`;
        const newHeight = Math.max(minHeight, Math.min(textarea.scrollHeight, maxHeight ?? Infinity));
        textarea.style.height = `${newHeight}px`;
    }, [minHeight, maxHeight]);

    useEffect(() => {
        if (textareaRef.current) textareaRef.current.style.height = `${minHeight}px`;
    }, [minHeight]);

    return { textareaRef, adjustHeight };
}

export function AnimatedAIChat({ onSendMessage, isLoading }) {
    const [value, setValue] = useState("");
    const [activeSuggestion, setActiveSuggestion] = useState(-1);
    const [showCommandPalette, setShowCommandPalette] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [inputFocused, setInputFocused] = useState(false);
    const { textareaRef, adjustHeight } = useAutoResizeTextarea({ minHeight: 60, maxHeight: 200 });
    const commandPaletteRef = useRef(null);

    const commandSuggestions = [
        { icon: <ImageIcon className="w-4 h-4" />, label: "What is AI?", prefix: "What is AI?" },
        { icon: <Layout className="w-4 h-4" />, label: "What is ML?", prefix: "What is Machine Learning?" },
        { icon: <MonitorIcon className="w-4 h-4" />, label: "Deep Learning?", prefix: "What is Deep Learning?" },
        { icon: <Sparkles className="w-4 h-4" />, label: "What is NLP?", prefix: "What is Natural Language Processing?" },
    ];

    useEffect(() => {
        if (value.startsWith('/') && !value.includes(' ')) {
            setShowCommandPalette(true);
            const idx = commandSuggestions.findIndex(c => c.prefix.startsWith(value));
            setActiveSuggestion(idx >= 0 ? idx : -1);
        } else {
            setShowCommandPalette(false);
        }
    }, [value]);

    useEffect(() => {
        const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            const commandButton = document.querySelector('[data-command-button]');
            if (commandPaletteRef.current &&
                !commandPaletteRef.current.contains(event.target) &&
                !commandButton?.contains(event.target)) {
                setShowCommandPalette(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleKeyDown = (e) => {
        if (showCommandPalette) {
            if (e.key === 'ArrowDown') { e.preventDefault(); setActiveSuggestion(p => p < commandSuggestions.length - 1 ? p + 1 : 0); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); setActiveSuggestion(p => p > 0 ? p - 1 : commandSuggestions.length - 1); }
            else if (e.key === 'Tab' || e.key === 'Enter') {
                e.preventDefault();
                if (activeSuggestion >= 0) { setValue(commandSuggestions[activeSuggestion].prefix + ' '); setShowCommandPalette(false); }
            } else if (e.key === 'Escape') { e.preventDefault(); setShowCommandPalette(false); }
        } else if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (value.trim()) handleSendMessage();
        }
    };

    const handleSendMessage = () => {
        if (value.trim()) {
            onSendMessage && onSendMessage(value.trim());
            setValue("");
            adjustHeight(true);
        }
    };

    const selectCommandSuggestion = (index) => {
        setValue(commandSuggestions[index].prefix + ' ');
        setShowCommandPalette(false);
    };

    return (
        <div className="flex flex-col w-full items-center justify-center bg-transparent text-white p-6 relative">
            <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-[128px] animate-pulse" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[128px] animate-pulse" />
            </div>

            <div className="w-full max-w-2xl mx-auto relative z-10">
                <motion.div className="relative space-y-6"
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>

                    <motion.div className="relative backdrop-blur-2xl bg-white/[0.02] rounded-2xl border border-white/[0.05] shadow-2xl"
                        initial={{ scale: 0.98 }} animate={{ scale: 1 }} transition={{ delay: 0.1 }}>

                        <AnimatePresence>
                            {showCommandPalette && (
                                <motion.div ref={commandPaletteRef}
                                    className="absolute left-4 right-4 bottom-full mb-2 backdrop-blur-xl bg-black/90 rounded-lg z-50 shadow-lg border border-white/10 overflow-hidden"
                                    initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}>
                                    <div className="py-1 bg-black/95">
                                        {commandSuggestions.map((s, i) => (
                                            <div key={i} onClick={() => selectCommandSuggestion(i)}
                                                className={cn("flex items-center gap-2 px-3 py-2 text-xs cursor-pointer transition-colors",
                                                    activeSuggestion === i ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5")}>
                                                <div className="w-5 h-5 flex items-center justify-center text-white/60">{s.icon}</div>
                                                <div className="font-medium">{s.label}</div>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="p-4">
                            <textarea ref={textareaRef} value={value}
                                onChange={(e) => { setValue(e.target.value); adjustHeight(); }}
                                onKeyDown={handleKeyDown}
                                onFocus={() => setInputFocused(true)}
                                onBlur={() => setInputFocused(false)}
                                placeholder="Ask me about AI, ML, Deep Learning..."
                                className="w-full px-4 py-3 resize-none bg-transparent border-none text-white/90 text-sm focus:outline-none placeholder:text-white/20 min-h-[60px]"
                                style={{ overflow: "hidden" }}
                            />
                        </div>

                        <div className="p-4 border-t border-white/[0.05] flex items-center justify-between gap-4">
                            <motion.button type="button" whileTap={{ scale: 0.94 }}
                                data-command-button onClick={() => setShowCommandPalette(p => !p)}
                                className={cn("p-2 text-white/40 hover:text-white/90 rounded-lg transition-colors",
                                    showCommandPalette && "bg-white/10 text-white/90")}>
                                <Command className="w-4 h-4" />
                            </motion.button>

                            <motion.button type="button" onClick={handleSendMessage}
                                whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                disabled={isLoading || !value.trim()}
                                className={cn("px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all",
                                    value.trim() ? "bg-white text-[#0A0A0B] shadow-lg" : "bg-white/[0.05] text-white/40")}>
                                {isLoading ? <LoaderIcon className="w-4 h-4 animate-spin" /> : <SendIcon className="w-4 h-4" />}
                                <span>Send</span>
                            </motion.button>
                        </div>
                    </motion.div>

                    <div className="flex flex-wrap items-center justify-center gap-2">
                        {commandSuggestions.map((s, i) => (
                            <motion.button key={i} onClick={() => selectCommandSuggestion(i)}
                                className="flex items-center gap-2 px-3 py-2 bg-white/[0.02] hover:bg-white/[0.05] rounded-lg text-sm text-white/60 hover:text-white/90 transition-all border border-white/[0.05]"
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                                {s.icon}<span>{s.label}</span>
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </div>

            <AnimatePresence>
                {isLoading && (
                    <motion.div className="mt-4 backdrop-blur-2xl bg-white/[0.02] rounded-full px-4 py-2 border border-white/[0.05]"
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-7 rounded-full bg-white/[0.05] flex items-center justify-center">
                                <span className="text-xs font-medium text-white/90">AI</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-white/70">
                                <span>Thinking</span>
                                <TypingDots />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {inputFocused && (
                <motion.div className="fixed w-[50rem] h-[50rem] rounded-full pointer-events-none z-0 opacity-[0.02] bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500 blur-[96px]"
                    animate={{ x: mousePosition.x - 400, y: mousePosition.y - 400 }}
                    transition={{ type: "spring", damping: 25, stiffness: 150 }} />
            )}
        </div>
    );
}

function TypingDots() {
    return (
        <div className="flex items-center ml-1">
            {[1, 2, 3].map((dot) => (
                <motion.div key={dot} className="w-1.5 h-1.5 bg-white/90 rounded-full mx-0.5"
                    animate={{ opacity: [0.3, 0.9, 0.3], scale: [0.85, 1.1, 0.85] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: dot * 0.15 }} />
            ))}
        </div>
    );
}