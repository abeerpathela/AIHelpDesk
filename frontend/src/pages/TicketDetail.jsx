import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import clsx from 'clsx';
import { Send, Sparkles, User, Bot, AlertCircle } from 'lucide-react';

const TicketDetail = () => {
    const { id } = useParams();
    const [ticket, setTicket] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const messagesEndRef = useRef(null);
    const [aiSuggestion, setAiSuggestion] = useState(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [ticketRes, messagesRes] = await Promise.all([
                    axios.get(`https://aihelpdesk-anxe.onrender.com/api/tickets/${id}`),
                    axios.get(`https://aihelpdesk-anxe.onrender.com/api/messages/${id}`),
                ]);
                setTicket(ticketRes.data);
                setMessages(messagesRes.data);

                // Mock generating AI suggestion locally based on ticket data
                // In a real app, this might come from the backend or a dedicated endpoint
                generateMockAiSuggestion(ticketRes.data);

            } catch (error) {
                console.error('Error fetching data', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const generateMockAiSuggestion = (ticketData) => {
        // Simple mock logic to simulate what the backend AI service might suggest
        let text = "Hello, thanks for contacting support. ";
        if (ticketData.category === 'billing') {
            text += "I can see your billing query. Let me check the invoice status for you.";
        } else if (ticketData.category === 'login') {
            text += "Have you tried resetting your password via the link on the homepage?";
        } else {
            text += "I'm looking into your request right now.";
        }
        setAiSuggestion(text);
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        try {
            const { data } = await axios.post('https://aihelpdesk-anxe.onrender.com/api/messages', {
                ticketId: id,
                content: newMessage,
            });
            setMessages([...messages, data]);
            setNewMessage('');
        } catch (error) {
            console.error('Error sending message', error);
        }
    };

    const useAiSuggestion = () => {
        setNewMessage(aiSuggestion);
    };

    if (loading) return <div className="p-8">Loading...</div>;
    if (!ticket) return <div className="p-8">Ticket not found</div>;

    return (
        <div className="flex h-[calc(100vh-140px)] gap-6">
            {/* Ticket Info & Chat */}
            <div className="flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b bg-gray-50 flex justify-between items-start">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">{ticket.subject}</h2>
                        <p className="text-sm text-gray-500 mt-1">From: {ticket.customerEmail}</p>
                    </div>
                    <div className="flex gap-2">
                        <span className={clsx("px-3 py-1 rounded-full text-xs font-semibold uppercase",
                            ticket.status === 'open' ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800")}>
                            {ticket.status}
                        </span>
                        <span className={clsx("px-3 py-1 rounded-full text-xs font-semibold uppercase",
                            ticket.priority === 'high' ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800")}>
                            {ticket.priority}
                        </span>
                    </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
                    {messages.length === 0 && (
                        <div className="text-center text-gray-400 my-10">No messages yet. Start the conversation.</div>
                    )}
                    {messages.map((msg) => {
                        const isAgent = msg.sender === 'agent' || msg.sender === 'ai';
                        return (
                            <div key={msg._id} className={clsx("flex gap-3", isAgent ? "flex-row-reverse" : "")}>
                                <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                                    isAgent ? "bg-indigo-100 text-indigo-600" : "bg-gray-200 text-gray-600")}>
                                    {isAgent ? <User size={16} /> : <User size={16} />}
                                </div>
                                <div className={clsx("max-w-[80%] rounded-2xl p-4 text-sm",
                                    isAgent ? "bg-indigo-600 text-white rounded-tr-none" : "bg-white border border-gray-100 rounded-tl-none")}>
                                    <p>{msg.content}</p>
                                    <p className={clsx("text-xs mt-2 opacity-70", isAgent ? "text-indigo-200" : "text-gray-400")}>
                                        {new Date(msg.createdAt).toLocaleTimeString()}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                    <div ref={messagesEndRef} />
                </div>

                {/* AI Suggestion Box */}
                {aiSuggestion && (
                    <div className="bg-purple-50 p-4 border-t border-purple-100 flex items-start gap-3">
                        <div className="bg-purple-100 p-2 rounded-lg text-purple-600 shrink-0">
                            <Sparkles size={18} />
                        </div>
                        <div className="flex-1">
                            <p className="text-xs font-bold text-purple-800 mb-1">AI Suggestion</p>
                            <p className="text-sm text-purple-700">{aiSuggestion}</p>
                        </div>
                        <button
                            onClick={useAiSuggestion}
                            className="text-xs font-medium bg-white text-purple-600 border border-purple-200 px-3 py-1.5 rounded-lg hover:bg-purple-100 transition"
                        >
                            Use
                        </button>
                    </div>
                )}

                {/* Composer */}
                <div className="p-4 bg-white border-t">
                    <form onSubmit={handleSendMessage} className="flex gap-4">
                        <input
                            type="text"
                            className="flex-1 border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                            placeholder="Type your reply..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition flex items-center justify-center aspect-square"
                        >
                            <Send size={20} />
                        </button>
                    </form>
                </div>
            </div>

            {/* Sidebar Info */}
            <div className="w-80 space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <AlertCircle size={18} className="text-indigo-600" />
                        AI Analysis
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Sentiment</p>
                            <div className="flex items-center gap-2">
                                <div className={clsx("w-2 h-2 rounded-full",
                                    ticket.sentiment === 'angry' ? 'bg-red-500' :
                                        ticket.sentiment === 'happy' ? 'bg-green-500' : 'bg-yellow-500')}>
                                </div>
                                <span className="capitalize text-sm font-medium">{ticket.sentiment}</span>
                            </div>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Category</p>
                            <span className="capitalize text-sm font-medium bg-gray-100 px-2 py-1 rounded-md">
                                {ticket.category}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TicketDetail;
