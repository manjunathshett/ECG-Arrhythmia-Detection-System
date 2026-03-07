import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
    id: string;
    sender: "bot" | "user";
    text: string;
}

const ChatbotWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            sender: "bot",
            text: "Hello! I am your AI Medical Assistant. Ask me any medical questions.",
        },
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            sender: "user",
            text: input.trim(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);

        try {
            const formData = new FormData();
            formData.append("msg", userMessage.text);

            const response = await fetch("http://192.168.141.90:8080/get", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                throw new Error("Failed to communicate with chatbot server.");
            }

            const replyText = await response.text();

            setMessages((prev) => [
                ...prev,
                {
                    id: (Date.now() + 1).toString(),
                    sender: "bot",
                    text: replyText,
                },
            ]);
        } catch (error) {
            console.error(error);
            setMessages((prev) => [
                ...prev,
                {
                    id: (Date.now() + 1).toString(),
                    sender: "bot",
                    text: "Sorry, I am having trouble connecting to the medical API right now. Please ensure the backend server is running on port 8080.",
                },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Floating Action Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center transition-transform hover:scale-105 z-50 animate-fade-in ${isOpen ? 'hidden' : 'flex'}`}
                aria-label="Open Medical Chatbot"
            >
                <MessageSquare className="h-6 w-6" />
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-6 right-6 w-[350px] sm:w-[400px] h-[500px] max-h-[80vh] flex flex-col bg-card border border-border rounded-2xl shadow-xl z-50 overflow-hidden animate-scale-in">
                    {/* Header */}
                    <div className="gradient-primary text-primary-foreground p-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Bot className="h-5 w-5" />
                            <h3 className="font-semibold text-lg">Medical Chatbot</h3>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                            aria-label="Close Chat"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background/50">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex gap-3 max-w-[85%] ${msg.sender === "user" ? "ml-auto flex-row-reverse" : ""}`}
                            >
                                <div
                                    className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === "user" ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"
                                        }`}
                                >
                                    {msg.sender === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                                </div>
                                <div
                                    className={`px-4 py-2 rounded-2xl text-sm ${msg.sender === "user"
                                        ? "bg-accent text-accent-foreground rounded-tr-none"
                                        : "bg-muted text-foreground rounded-tl-none border border-border"
                                        }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex gap-3 max-w-[85%]">
                                <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                                    <Bot className="h-4 w-4" />
                                </div>
                                <div className="px-4 py-3 rounded-2xl rounded-tl-none bg-muted border border-border flex items-center gap-1.5">
                                    <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                                    <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                                    <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "300ms" }} />
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <form
                        onSubmit={handleSend}
                        className="p-3 bg-card border-t border-border flex items-center gap-2"
                    >
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your medical query..."
                            className="flex-1 bg-muted/50 border border-border rounded-full px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                            disabled={isLoading}
                        />
                        <Button
                            type="submit"
                            size="icon"
                            className="rounded-full shrink-0 h-9 w-9"
                            disabled={!input.trim() || isLoading}
                        >
                            <Send className="h-4 w-4" />
                            <span className="sr-only">Send</span>
                        </Button>
                    </form>
                </div>
            )}
        </>
    );
};

export default ChatbotWidget;
