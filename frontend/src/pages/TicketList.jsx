import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import clsx from 'clsx';

const TicketList = () => {
    const [tickets, setTickets] = useState([]);

    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const { data } = await axios.get('https://aihelpdesk-anxe.onrender.com/api/tickets');
                setTickets(data);
            } catch (error) {
                console.error('Error fetching tickets', error);
            }
        };
        fetchTickets();
    }, []);

    const statusColors = {
        open: 'bg-yellow-100 text-yellow-800',
        pending: 'bg-blue-100 text-blue-800',
        closed: 'bg-green-100 text-green-800',
    };

    const priorityColors = {
        low: 'bg-gray-100 text-gray-800',
        medium: 'bg-orange-100 text-orange-800',
        high: 'bg-red-100 text-red-800',
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">All Tickets</h2>
                <Link
                    to="/tickets/new"
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                    Create Ticket
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-3 text-sm font-medium text-gray-500">Subject</th>
                            <th className="px-6 py-3 text-sm font-medium text-gray-500">Customer</th>
                            <th className="px-6 py-3 text-sm font-medium text-gray-500">Status</th>
                            <th className="px-6 py-3 text-sm font-medium text-gray-500">Priority</th>
                            <th className="px-6 py-3 text-sm font-medium text-gray-500">Category</th>
                            <th className="px-6 py-3 text-sm font-medium text-gray-500">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {tickets.map((ticket) => (
                            <tr key={ticket._id} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 font-medium text-gray-900">{ticket.subject}</td>
                                <td className="px-6 py-4 text-gray-600">{ticket.customerEmail}</td>
                                <td className="px-6 py-4">
                                    <span className={clsx("px-2 py-1 text-xs rounded-full font-medium", statusColors[ticket.status])}>
                                        {ticket.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={clsx("px-2 py-1 text-xs rounded-full font-medium", priorityColors[ticket.priority])}>
                                        {ticket.priority}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-600 capitalize">{ticket.category}</td>
                                <td className="px-6 py-4">
                                    <Link
                                        to={`/tickets/${ticket._id}`}
                                        className="text-indigo-600 font-medium hover:underline"
                                    >
                                        View
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {tickets.length === 0 && (
                            <tr>
                                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                                    No tickets found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TicketList;
