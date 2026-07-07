import React from 'react';
import Layout from '../components/Layout';
import { Users, Settings, Package, Activity } from 'lucide-react';

const AdminDashboard = () => {
    return (
        <Layout title="Admin Dashboard">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-sm border flex items-center">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-full mr-4">
                        <Users size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Total Users</p>
                        <p className="text-2xl font-bold">1,240</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border flex items-center">
                    <div className="p-3 bg-green-100 text-green-600 rounded-full mr-4">
                        <Activity size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Active Calls</p>
                        <p className="text-2xl font-bold">12</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border flex items-center">
                    <div className="p-3 bg-yellow-100 text-yellow-600 rounded-full mr-4">
                        <Package size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Device Inventory</p>
                        <p className="text-2xl font-bold">450</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border flex items-center">
                    <div className="p-3 bg-purple-100 text-purple-600 rounded-full mr-4">
                        <Settings size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">System Health</p>
                        <p className="text-2xl font-bold text-green-600">Healthy</p>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-4">System Management</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h4 className="font-medium text-gray-600">User Management</h4>
                        <div className="flex justify-between p-3 bg-gray-50 rounded border">
                            <span>Doctors</span>
                            <button className="text-blue-600 text-sm font-medium">Manage</button>
                        </div>
                        <div className="flex justify-between p-3 bg-gray-50 rounded border">
                            <span>Patients</span>
                            <button className="text-blue-600 text-sm font-medium">Manage</button>
                        </div>
                        <div className="flex justify-between p-3 bg-gray-50 rounded border">
                            <span>Staff</span>
                            <button className="text-blue-600 text-sm font-medium">Manage</button>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-medium text-gray-600">IoT Device Control</h4>
                        <div className="flex justify-between p-3 bg-gray-50 rounded border">
                            <span>BP Monitors</span>
                            <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">120 Online</span>
                        </div>
                        <div className="flex justify-between p-3 bg-gray-50 rounded border">
                            <span>Pulse Oximeters</span>
                            <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">80 Online</span>
                        </div>
                        <div className="flex justify-between p-3 bg-gray-50 rounded border">
                            <span>Glucometers</span>
                            <span className="text-xs bg-yellow-100 text-yellow-600 px-2 py-1 rounded">40 Warning</span>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default AdminDashboard;
