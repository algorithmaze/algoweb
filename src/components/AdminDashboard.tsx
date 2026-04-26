import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config';

interface Application {
  id: string;
  type?: 'course' | 'internship';
  name: string;
  email: string;
  phone: string;
  
  // Course
  course?: string;
  dob?: string;
  studying?: string;
  leadDetails?: string;

  // Internship
  educationLevel?: string;
  department?: string;
  internshipDomain?: string;

  status: string;
  date: string;
}

export default function AdminDashboard() {
  const [apps, setApps] = useState<Application[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'course' | 'internship' | 'messages'>('course');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/amaiadmin');
      return;
    }
    
    // Fetch Applications
    fetch(`${API_BASE_URL}/api/applications`)
      .then(res => res.json())
      .then(data => setApps(data))
      .catch(err => console.error(err));

    // Fetch Messages
    fetch(`${API_BASE_URL}/api/contact`)
      .then(res => res.json())
      .then(data => setMessages(data))
      .catch(err => console.error(err));
  }, [navigate]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/applications/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        setApps(apps.map(app => app.id === id ? { ...app, status: newStatus } : app));
      }
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const filteredApps = apps.filter(app => {
    if (activeTab === 'course') return app.type === 'course' || !app.type; // fallback for old data
    if (activeTab === 'internship') return app.type === 'internship';
    return false;
  });

  return (
    <div className="min-h-screen bg-dark-black text-white font-sans relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-electric-blue/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 py-12 relative z-10 max-w-[1400px]">
        <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-teal-green">Admin ERP</h1>
            <p className="text-white/50 mt-2">Manage Student Applications & Messages</p>
          </div>
          <button 
            onClick={() => { localStorage.removeItem('adminToken'); navigate('/amaiadmin'); }}
            className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-bold hover:bg-white/10 transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-4 mb-8">
          <button 
            onClick={() => setActiveTab('course')}
            className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'course' ? 'bg-electric-blue text-dark-black shadow-[0_0_20px_rgba(0,229,255,0.4)]' : 'bg-white/5 text-white/50 hover:bg-white/10 border border-white/10'}`}
          >
            Course Applications
          </button>
          <button 
            onClick={() => setActiveTab('internship')}
            className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'internship' ? 'bg-teal-green text-dark-black shadow-[0_0_20px_rgba(0,255,198,0.4)]' : 'bg-white/5 text-white/50 hover:bg-white/10 border border-white/10'}`}
          >
            Internship Applications
          </button>
          <button 
            onClick={() => setActiveTab('messages')}
            className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'messages' ? 'bg-white text-dark-black shadow-[0_0_20px_rgba(255,255,255,0.4)]' : 'bg-white/5 text-white/50 hover:bg-white/10 border border-white/10'}`}
          >
            Contact Messages
          </button>
        </div>

        <div className="glass-ui !p-0 overflow-hidden rounded-2xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                {activeTab === 'course' && (
                  <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-widest text-electric-blue">
                    <th className="p-6 font-bold whitespace-nowrap">Date</th>
                    <th className="p-6 font-bold whitespace-nowrap">Applicant</th>
                    <th className="p-6 font-bold whitespace-nowrap">Contact & DOB</th>
                    <th className="p-6 font-bold whitespace-nowrap">Studying</th>
                    <th className="p-6 font-bold whitespace-nowrap">Course Program</th>
                    <th className="p-6 font-bold whitespace-nowrap">Goals</th>
                    <th className="p-6 font-bold text-center whitespace-nowrap">Status</th>
                  </tr>
                )}
                {activeTab === 'internship' && (
                  <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-widest text-teal-green">
                    <th className="p-6 font-bold whitespace-nowrap">Date</th>
                    <th className="p-6 font-bold whitespace-nowrap">Applicant</th>
                    <th className="p-6 font-bold whitespace-nowrap">Contact</th>
                    <th className="p-6 font-bold whitespace-nowrap">Education & Dept</th>
                    <th className="p-6 font-bold whitespace-nowrap">Internship Domain</th>
                    <th className="p-6 font-bold text-center whitespace-nowrap">Status</th>
                  </tr>
                )}
                {activeTab === 'messages' && (
                  <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-widest text-white">
                    <th className="p-6 font-bold whitespace-nowrap">Date</th>
                    <th className="p-6 font-bold whitespace-nowrap">Sender</th>
                    <th className="p-6 font-bold whitespace-nowrap">Contact</th>
                    <th className="p-6 font-bold whitespace-nowrap">Message</th>
                  </tr>
                )}
              </thead>
              <tbody className="divide-y divide-white/5">
                {activeTab !== 'messages' ? filteredApps.map(app => (
                  <tr key={app.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-6 text-sm text-white/50 whitespace-nowrap">
                      {new Date(app.date).toLocaleDateString()}
                    </td>
                    <td className="p-6 whitespace-nowrap">
                      <div className="font-bold">{app.name}</div>
                      <div className="text-xs text-white/50 mt-1">{app.email}</div>
                    </td>
                    
                    {activeTab === 'course' ? (
                      <>
                        <td className="p-6 text-sm text-cyan-50/80 whitespace-nowrap">
                          <div>{app.phone}</div>
                          <div className="text-xs text-white/40 mt-1">{app.dob ? `DOB: ${app.dob}` : 'N/A'}</div>
                        </td>
                        <td className="p-6 text-sm font-medium whitespace-nowrap">
                          {app.studying || 'N/A'}
                        </td>
                        <td className="p-6 text-sm font-bold text-electric-blue whitespace-nowrap">
                          {app.course}
                        </td>
                        <td className="p-6 text-sm text-white/60 max-w-xs truncate" title={app.leadDetails}>
                          {app.leadDetails || 'N/A'}
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="p-6 text-sm text-cyan-50/80 whitespace-nowrap">
                          {app.phone}
                        </td>
                        <td className="p-6 text-sm whitespace-nowrap">
                          <span className="font-bold text-white bg-white/10 px-2 py-0.5 rounded">{app.educationLevel}</span>
                          <span className="ml-2 text-white/70">{app.department}</span>
                        </td>
                        <td className="p-6 text-sm font-bold text-teal-green whitespace-nowrap">
                          {app.internshipDomain}
                        </td>
                      </>
                    )}

                    <td className="p-6 text-center whitespace-nowrap">
                      <select 
                        value={app.status || 'Applied'}
                        onChange={(e) => handleStatusChange(app.id, e.target.value)}
                        className={`bg-[#111] border rounded-lg px-3 py-1 text-xs font-black uppercase tracking-widest cursor-pointer outline-none transition-colors 
                          ${app.status === 'Applied' ? 'border-orange-500/30 text-orange-400' : ''}
                          ${app.status === 'Paid' || app.status === 'Paid/Free' ? 'border-blue-500/30 text-blue-400' : ''}
                          ${app.status === 'Joined' ? 'border-teal-green/30 text-teal-green' : ''}
                          ${app.status === 'Canceled' ? 'border-red-500/30 text-red-400' : ''}
                          ${!['Applied', 'Paid', 'Paid/Free', 'Joined', 'Canceled'].includes(app.status || 'Applied') ? 'border-white/20 text-white/70' : ''}
                        `}
                      >
                        <option value="Applied">Applied</option>
                        {activeTab === 'course' ? (
                          <option value="Paid">Paid</option>
                        ) : (
                          <option value="Paid/Free">Paid/Free</option>
                        )}
                        <option value="Joined">Joined</option>
                        <option value="Canceled">Canceled</option>
                        
                        {!['Applied', 'Paid', 'Paid/Free', 'Joined', 'Canceled'].includes(app.status || 'Applied') && (
                          <option value={app.status}>{app.status}</option>
                        )}
                      </select>
                    </td>
                  </tr>
                )) : messages.map(msg => (
                  <tr key={msg.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-6 text-sm text-white/50 whitespace-nowrap">
                      {new Date(msg.date).toLocaleDateString()}
                    </td>
                    <td className="p-6 whitespace-nowrap">
                      <div className="font-bold">{msg.name}</div>
                      <div className="text-xs text-white/50 mt-1">{msg.email}</div>
                    </td>
                    <td className="p-6 text-sm text-cyan-50/80 whitespace-nowrap">
                      {msg.phone}
                    </td>
                    <td className="p-6 text-sm text-white/60">
                      {msg.message}
                    </td>
                  </tr>
                ))}
                
                {((activeTab !== 'messages' && filteredApps.length === 0) || (activeTab === 'messages' && messages.length === 0)) && (
                  <tr>
                    <td colSpan={activeTab === 'course' ? 7 : (activeTab === 'internship' ? 6 : 4)} className="p-12 text-center text-white/50">No data found in this category.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
