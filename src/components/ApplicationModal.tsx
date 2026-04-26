import { useState } from 'react';
import { API_BASE_URL } from '../config';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'course' | 'internship';
  courseName?: string;
}

export default function ApplicationModal({ isOpen, onClose, type, courseName }: ApplicationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  
  // Course specific
  const [dob, setDob] = useState('');
  const [studying, setStudying] = useState('');
  const [leadDetails, setLeadDetails] = useState('');
  
  // Internship specific
  const [educationLevel, setEducationLevel] = useState('UG');
  const [department, setDepartment] = useState('');
  const [internshipDomain, setInternshipDomain] = useState('Fullstack with AI');
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    const payload = type === 'course' 
      ? { type, name, email, phone, dob, studying, leadDetails, course: courseName, status: 'Applied' }
      : { type, name, email, phone, educationLevel, department, internshipDomain, status: 'Applied' };

    try {
      const res = await fetch(`${API_BASE_URL}/api/applications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        setStatus('success');
        setTimeout(() => {
          setStatus('idle');
          onClose();
        }, 2000);
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-dark-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative glass-ui !p-8 md:!p-10 w-full max-w-lg max-h-[90vh] overflow-y-auto border border-white/10 shadow-[0_0_50px_rgba(0,229,255,0.15)] rounded-2xl transform transition-all animate-in zoom-in-95 scrollbar-hide">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors z-10"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        {status === 'success' ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-teal-green/20 text-teal-green rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Application Received!</h2>
            <p className="text-cyan-50/70">We will contact you shortly.</p>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <h2 className="text-2xl font-extrabold text-white mb-2">
                {type === 'course' ? 'Join Program' : 'Apply for Internship'}
              </h2>
              {type === 'course' && <p className="text-sm font-bold text-electric-blue">{courseName}</p>}
              {type === 'internship' && <p className="text-sm font-bold text-teal-green">Launch Your Career</p>}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/50 font-bold mb-2">Full Name</label>
                  <input required type="text" value={name} onChange={e => setName(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-electric-blue transition-colors" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/50 font-bold mb-2">Mobile Number</label>
                  <input required type="tel" pattern="[0-9]{10}" maxLength={10} title="Please enter exactly 10 digits" value={phone} onChange={e => setPhone(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-electric-blue transition-colors" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs uppercase tracking-widest text-white/50 font-bold mb-2">Email Address</label>
                <input required type="email" pattern="[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$" title="Please enter a valid email address" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-electric-blue transition-colors" />
              </div>

              {type === 'course' && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-white/50 font-bold mb-2">Date of Birth</label>
                      <input required type="date" value={dob} onChange={e => setDob(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-electric-blue transition-colors [color-scheme:dark]" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-white/50 font-bold mb-2">Currently Studying</label>
                      <input required type="text" placeholder="Grade, School or College" value={studying} onChange={e => setStudying(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-electric-blue transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/50 font-bold mb-2">Future Expectations & Goals</label>
                    <textarea required rows={3} placeholder="Tell us what you hope to achieve..." value={leadDetails} onChange={e => setLeadDetails(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-electric-blue transition-colors resize-none" />
                  </div>
                </>
              )}

              {type === 'internship' && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-white/50 font-bold mb-2">Education Level</label>
                      <select required value={educationLevel} onChange={e => setEducationLevel(e.target.value)} className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-green transition-colors appearance-none">
                        <option value="UG">Undergraduate (UG)</option>
                        <option value="PG">Postgraduate (PG)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-white/50 font-bold mb-2">Department / Major</label>
                      <input required type="text" placeholder="e.g. Computer Science" value={department} onChange={e => setDepartment(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-green transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/50 font-bold mb-2">Internship Domain Needed</label>
                    <select required value={internshipDomain} onChange={e => setInternshipDomain(e.target.value)} className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-green transition-colors appearance-none">
                      <option value="Fullstack with AI">Fullstack with AI</option>
                      <option value="App development with AI">App development with AI</option>
                      <option value="UI and UX with AI">UI and UX with AI</option>
                      <option value="AI and Automations">AI and Automations</option>
                      <option value="agentic AI">Agentic AI</option>
                      <option value="Robotics and IoT">Robotics and IoT</option>
                    </select>
                  </div>
                </>
              )}
              
              {status === 'error' && <p className="text-red-400 text-sm text-center">Something went wrong. Please try again.</p>}
              
              <button disabled={status === 'loading'} type="submit" className={`w-full mt-4 py-4 ${type === 'course' ? 'bg-gradient-to-r from-electric-blue to-teal-green shadow-[0_0_20px_rgba(0,229,255,0.4)] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)]' : 'bg-white shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] text-dark-black'} font-extrabold rounded-xl transition-all flex justify-center items-center`}>
                {status === 'loading' ? (
                  <svg className="animate-spin h-5 w-5 text-dark-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                ) : "Submit Application"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
