import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import API from '../api';
import { Users, Video, FileText } from 'lucide-react';
import { MeetingProvider, Meeting } from '@videosdk.live/react-sdk';

const DoctorDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [selectedMeeting, setSelectedMeeting] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await API.get('/appointments');
                setAppointments(res.data);
            } catch (err) {
                console.error('Error fetching appointments', err);
            }
        };
        fetchData();
    }, []);

    return (
        <Layout title="Doctor Dashboard">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-sm border flex items-center">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-full mr-4">
                        <Users size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Total Patients</p>
                        <p className="text-2xl font-bold">124</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border flex items-center">
                    <div className="p-3 bg-green-100 text-green-600 rounded-full mr-4">
                        <Video size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Today's Calls</p>
                        <p className="text-2xl font-bold">{appointments.length}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border flex items-center">
                    <div className="p-3 bg-purple-100 text-purple-600 rounded-full mr-4">
                        <FileText size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Pending Reports</p>
                        <p className="text-2xl font-bold">8</p>
                    </div>
                </div>
            </div>

            {selectedMeeting ? (
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <button 
                        onClick={() => setSelectedMeeting(null)}
                        className="mb-4 text-blue-600 hover:underline"
                    >
                        ← Back to Dashboard
                    </button>
                    <div className="h-[500px] bg-black rounded-lg flex items-center justify-center text-white relative">
                        <div className="absolute top-4 right-4 bg-blue-600 px-3 py-1 rounded text-xs">
                            Stethoscope Mode: ON
                        </div>
                        <p>VideoSDK Call Interface (Simulation)</p>
                        {/* In real app: <MeetingProvider meetingId={selectedMeeting.id} token={token}> <Meeting /> </MeetingProvider> */}
                    </div>
                </div>
            ) : (
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h3 className="text-lg font-semibold mb-4">Today's Appointments</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-gray-400 text-sm border-b">
                                    <th className="pb-2">Patient</th>
                                    <th className="pb-2">Time</th>
                                    <th className="pb-2">Reason</th>
                                    <th className="pb-2">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {appointments.map((a, i) => (
                                    <tr key={i} className="border-b last:border-0">
                                        <td className="py-3 text-sm font-medium">{a.patient?.name || 'Unknown'}</td>
                                        <td className="py-3 text-sm text-gray-500">{new Date(a.start).toLocaleTimeString()}</td>
                                        <td className="py-3 text-sm">{a.reason || 'General Checkup'}</td>
                                        <td className="py-3">
                                            <button 
                                                onClick={() => setSelectedMeeting(a)}
                                                className="bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700"
                                            >
                                                Start Call
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </Layout>
    );
};

export default DoctorDashboard;
