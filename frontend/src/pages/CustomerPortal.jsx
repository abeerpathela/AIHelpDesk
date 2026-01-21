import { useState } from 'react';
import axios from 'axios';
import { CheckCircle, Send } from 'lucide-react';

const CustomerPortal = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        description: '',
    });
    const [submitted, setSubmitted] = useState(false);
    const [ticketId, setTicketId] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { data } = await axios.post('https://aihelpdesk-anxe.onrender.com/api/tickets/public', {
                customerName: formData.name,
                customerEmail: formData.email,
                subject: formData.subject,
                description: formData.description,
            });

            setTicketId(data._id);
            setSubmitted(true);
        } catch (error) {
            console.error('Error submitting ticket', error);
            alert('Failed to submit ticket. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-neutral-50">
                <div className="bg-white p-8 rounded-xl shadow-lg border border-neutral-200 max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle size={32} className="text-emerald-600" />
                    </div>
                    <h2 className="text-2xl font-semibold text-neutral-900 mb-3">Ticket Submitted!</h2>
                    <p className="text-neutral-600 mb-6">
                        Your support ticket has been created successfully. Our team will get back to you soon.
                    </p>
                    <div className="bg-neutral-100 p-4 rounded-lg mb-6">
                        <p className="text-sm text-neutral-500 mb-1">Ticket ID</p>
                        <p className="font-mono text-lg font-semibold text-neutral-900">{ticketId}</p>
                    </div>
                    <button
                        onClick={() => {
                            setSubmitted(false);
                            setFormData({ name: '', email: '', subject: '', description: '' });
                        }}
                        className="w-full bg-primary-600 text-white py-2.5 rounded-lg font-medium hover:bg-primary-700 transition-all"
                    >
                        Submit Another Ticket
                    </button>
                    <a
                        href="/"
                        className="block mt-4 text-sm text-neutral-600 hover:text-neutral-900"
                    >
                        ← Back to Home
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-50 py-12">
            <div className="max-w-2xl mx-auto px-6">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-neutral-900 mb-2">Submit a Support Ticket</h1>
                    <p className="text-neutral-600">We're here to help! Describe your issue below.</p>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-lg border border-neutral-200">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-1.5">Your Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-1.5">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                required
                                className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="john@example.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-1.5">Subject</label>
                            <input
                                type="text"
                                name="subject"
                                required
                                className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="Brief description of your issue"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-1.5">Description</label>
                            <textarea
                                name="description"
                                required
                                rows="6"
                                className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Please provide as much detail as possible..."
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-all duration-200 shadow-sm hover:shadow flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>Processing...</>
                            ) : (
                                <>
                                    <Send size={20} />
                                    Submit Ticket
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <a href="/" className="text-sm text-neutral-600 hover:text-neutral-900">
                            ← Back to Home
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerPortal;
