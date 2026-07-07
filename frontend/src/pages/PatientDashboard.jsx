import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import API from '../api';
import { Activity, Calendar, Clipboard } from 'lucide-react';

const PatientDashboard = () => {
    const [vitals, setVitals] = useState([]);
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const vRes = await API.get('/patients/vitals');
                const aRes = await API.get('/appointments');
                setVitals(vRes.data);
                setAppointments(aRes.data);
            } catch (err) {
                console.error('Error fetching data', err);
            }
        };
        fetchData();
    }, []);

    return (
        <Layout title="Patient Dashboard">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border flex items-center">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-full mr-4">
                        <Activity size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Latest Heart Rate</p>
                        <p className="text-2xl font-bold">{vitals[0]?.valueQuantity?.value || '--'} bpm</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border flex items-center">
                    <div className="p-3 bg-green-100 text-green-600 rounded-full mr-4">
                        <Calendar size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Upcoming Appointment</p>
                        <p className="text-2xl font-bold">{appointments[0] ? new Date(appointments[0].start).toLocaleDateString() : 'None'}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border flex items-center">
                    <div className="p-3 bg-purple-100 text-purple-600 rounded-full mr-4">
                        <Clipboard size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Medical Records</p>
                        <p className="text-2xl font-bold">Active</p>
                    </div>
                </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h3 className="text-lg font-semibold mb-4">Recent Vitals</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-gray-400 text-sm border-b">
                                    <th className="pb-2">Metric</th>
                                    <th className="pb-2">Value</th>
                                    <th className="pb-2">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {vitals.map((v, i) => (
                                    <tr key={i} className="border-b last:border-0">
                                        <td className="py-3 text-sm">{v.code.display}</td>
                                        <td className="py-3 text-sm font-medium">{v.valueQuantity.value} {v.valueQuantity.unit}</td>
                                        <td className="py-3 text-sm text-gray-500">{new Date(v.effectiveDateTime).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h3 className="text-lg font-semibold mb-4">My Appointments</h3>
                    <div className="space-y-4">
                        {appointments.map((a, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded border">
                                <div>
                                    <p className="font-medium">{a.serviceType || 'Consultation'}</p>
                                    <p className="text-xs text-gray-500">{new Date(a.start).toLocaleString()}</p>
                                </div>
                                <span className={`px-2 py-1 text-xs rounded ${a.status === 'booked' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                                    {a.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default PatientDashboard;
