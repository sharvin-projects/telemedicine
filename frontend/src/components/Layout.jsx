import React, { useContext } from 'react';
import { AuthContext } from '../AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, User as UserIcon, Home } from 'lucide-react';

const Layout = ({ children, title }) => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex">
            <aside className="w-64 bg-blue-900 text-white flex flex-col">
                <div className="p-6 text-2xl font-bold border-b border-blue-800">
                    TeleHealth
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link to="/" className="flex items-center p-2 hover:bg-blue-800 rounded">
                        <Home className="mr-2" size={20} /> Dashboard
                    </Link>
                    {user?.role === 'Patient' && (
                        <Link to="/patient/vitals" className="flex items-center p-2 hover:bg-blue-800 rounded">
                            <UserIcon className="mr-2" size={20} /> My Vitals
                        </Link>
                    )}
                    {user?.role === 'Doctor' && (
                        <Link to="/doctor/appointments" className="flex items-center p-2 hover:bg-blue-800 rounded">
                            <UserIcon className="mr-2" size={20} /> Appointments
                        </Link>
                    )}
                </nav>
                <div className="p-4 border-t border-blue-800">
                    <div className="flex items-center mb-4 px-2">
                        <UserIcon size={16} className="mr-2" />
                        <span className="text-sm truncate">{user?.email}</span>
                    </div>
                    <button 
                        onClick={() => { logout(); navigate('/login'); }}
                        className="w-full flex items-center justify-center p-2 bg-red-600 hover:bg-red-700 rounded text-sm"
                    >
                        <LogOut className="mr-2" size={16} /> Logout
                    </button>
                </div>
            </aside>
            <main className="flex-1 flex flex-col">
                <header className="h-16 bg-white border-b flex items-center justify-between px-8">
                    <h1 className="text-xl font-semibold">{title}</h1>
                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-500">{user?.role}</span>
                    </div>
                </header>
                <div className="p-8 overflow-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
