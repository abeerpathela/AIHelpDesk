import { useState, useEffect } from 'react';
import axios from 'axios';
import { Ticket, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
// ... (lines 4-32 omitted for brevity in thought process, but tool needs exact context if I do large chunk)

// Wait, replace_file_content works best with contiguous blocks.
// I have two spots: line 3 and line 33. I should use multi_replace_file_content.

const Dashboard = () => {
    const [stats, setStats] = useState({
        total: 0,
        open: 0,
        closed: 0,
        high: 0,
    });

    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const { data } = await axios.get('https://aihelpdesk-anxe.onrender.com/api/tickets');
                setStats({
                    total: data.length,
                    open: data.filter(t => t.status === 'open').length,
                    closed: data.filter(t => t.status === 'closed').length,
                    high: data.filter(t => t.priority === 'high').length,
                });
            } catch (error) {
                console.error('Error fetching stats', error);
            }
        };
        fetchTickets();
    }, []);

    const cards = [
        { label: 'Total Tickets', value: stats.total, icon: Ticket, color: 'bg-primary-50 text-primary-600' },
        { label: 'Open Tickets', value: stats.open, icon: Clock, color: 'bg-amber-50 text-amber-600' },
        { label: 'Closed Tickets', value: stats.closed, icon: CheckCircle, color: 'bg-emerald-50 text-emerald-600' },
        { label: 'High Priority', value: stats.high, icon: AlertTriangle, color: 'bg-rose-50 text-rose-600' },
    ];

    return (
        <div>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-6">Dashboard Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <div key={card.label} className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200 hover:shadow-md transition-shadow duration-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-neutral-500 mb-1">{card.label}</p>
                                    <p className="text-3xl font-semibold text-neutral-900">{card.value}</p>
                                </div>
                                <div className={`p-3 rounded-lg ${card.color}`}>
                                    <Icon size={24} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Dashboard;
