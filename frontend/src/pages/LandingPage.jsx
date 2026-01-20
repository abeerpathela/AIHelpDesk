import { Link } from 'react-router-dom';
import { Headset, Users } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-neutral-100">
            <div className="max-w-4xl w-full mx-auto px-6">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-3">AI Support Desk</h1>
                    <p className="text-lg text-neutral-600">Choose how you'd like to proceed</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Service Provider Portal */}
                    <Link
                        to="/agent/login"
                        className="group bg-white p-8 rounded-2xl shadow-lg border-2 border-neutral-200 hover:border-primary-500 hover:shadow-xl transition-all duration-300"
                    >
                        <div className="flex flex-col items-center text-center">
                            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary-200 transition-colors">
                                <Headset size={40} className="text-primary-600" />
                            </div>
                            <h2 className="text-2xl font-semibold text-neutral-900 mb-3">Service Provider</h2>
                            <p className="text-neutral-600 mb-6">
                                Login to manage and resolve customer tickets with AI assistance
                            </p>
                            <div className="mt-auto">
                                <span className="inline-flex items-center gap-2 text-primary-600 font-medium group-hover:gap-3 transition-all">
                                    Login to Dashboard
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    </Link>

                    {/* Customer Portal */}
                    <Link
                        to="/customer"
                        className="group bg-white p-8 rounded-2xl shadow-lg border-2 border-neutral-200 hover:border-emerald-500 hover:shadow-xl transition-all duration-300"
                    >
                        <div className="flex flex-col items-center text-center">
                            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-emerald-200 transition-colors">
                                <Users size={40} className="text-emerald-600" />
                            </div>
                            <h2 className="text-2xl font-semibold text-neutral-900 mb-3">Customer</h2>
                            <p className="text-neutral-600 mb-6">
                                Submit a support ticket or track your existing tickets
                            </p>
                            <div className="mt-auto">
                                <span className="inline-flex items-center gap-2 text-emerald-600 font-medium group-hover:gap-3 transition-all">
                                    Go to Customer Portal
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    </Link>
                </div>

                <div className="text-center mt-12 text-sm text-neutral-500">
                    <p>Need help? Contact support@aisupportdesk.com</p>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
