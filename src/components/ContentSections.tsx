import React from "react";

const SectionHeading = ({ title, subtitle }: { title: React.ReactNode, subtitle: string }) => (
  <div className="text-center mb-16 md:mb-24">
    <h2 className="text-3xl md:text-5xl font-extrabold font-sans text-white mb-6 tracking-tight drop-shadow-lg">
      {title}
    </h2>
    <p className="text-lg md:text-xl text-cyan-50/70 font-light max-w-2xl mx-auto font-heading">
      {subtitle}
    </p>
  </div>
);

import { useState } from 'react';
import ApplicationModal from './ApplicationModal';
import { API_BASE_URL } from '../config';

export function CoursesSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");

  const handleApply = (courseTitle: string) => {
    setSelectedCourse(courseTitle);
    setModalOpen(true);
  };

  const courses = [
    { 
      title: "Summer AI Bootcamp '26", 
      desc: "Don't waste your summer... upgrade your future! Learn AI Skills in just 10 Days.", 
      features: [
        "Build No-Code Apps & Websites",
        "Create Viral AI Reels & Videos",
        "Master ChatGPT & Prompts",
        "Smart Study & Homework Hacks",
        "Career & Future Growth"
      ],
      duration: "10 Days", 
      level: "Starts: 27-04-2026",
      price: "₹999 Only",
      seats: "20 Seats",
      discount: "School Students 50% OFF"
    },
    { 
      title: "Summer Robotics & IoT Bootcamp '26", 
      desc: "This summer, stop scrolling... start building! Turn ideas into real robots, smart devices, and future-ready skills in just 10 Days.", 
      features: [
        "Build & Control Real Robots",
        "Create IoT Smart Home Projects",
        "Learn Sensors & Electronics Basics",
        "Beginner Coding Made Easy",
        "Fun Hands-on Daily Activities",
        "Certificate + Future Tech Exposure"
      ],
      duration: "10 Days", 
      level: "Starts: 27-04-2026",
      price: "₹999 Only",
      seats: "20 Seats"
    }
  ];

  return (
    <section id="courses" className="py-24 md:py-32 relative border-t border-white/5 bg-dark-black z-20 overflow-hidden">
      {/* Background ambient glow for the section */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-electric-blue/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-teal-green/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <SectionHeading title={<>Future-Ready <span className="text-electric-blue drop-shadow-[0_0_15px_rgba(0,229,255,0.4)]">Bootcamps</span></>} subtitle="Learn from industry experts with our hands-on, futuristic curriculum." />
        
        {/* Centered grid for the 2 elite bootcamps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 xl:gap-12 max-w-6xl mx-auto">
          {courses.map((course, i) => (
            <div key={i} className={`glass-ui group hover:-translate-y-3 transition-all duration-500 flex flex-col justify-between !p-6 md:!p-8 relative overflow-hidden rounded-2xl ${course.title.includes("Bootcamp") ? "border-t-2 border-t-electric-blue shadow-[0_10px_30px_rgba(0,229,255,0.1)] hover:shadow-[0_20px_50px_rgba(0,229,255,0.25)] bg-gradient-to-b from-electric-blue/5 to-transparent" : "hover:border-white/20 hover:shadow-[0_15px_40px_rgba(255,255,255,0.05)]"}`}>
              
              {course.title.includes("Bootcamp") && (
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-teal-green to-transparent opacity-50" />
              )}

              <div className="flex-grow relative z-20">
                {course.discount && (
                  <div className="mb-5 inline-block bg-gradient-to-b from-yellow-300 to-orange-500 text-dark-black text-[10px] sm:text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-lg shadow-[0_8px_15px_rgba(255,165,0,0.4),inset_0_2px_0_rgba(255,255,255,0.6)] border-b-[4px] border-orange-700 transform -rotate-2 hover:rotate-0 hover:-translate-y-1 transition-all animate-pulse">
                    🎓 {course.discount}
                  </div>
                )}
                <div className="flex justify-between items-center mb-6">
                  <div className={`text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full ${course.title.includes("Bootcamp") ? "bg-electric-blue/20 text-electric-blue border border-electric-blue/30" : "bg-white/5 text-teal-green border border-white/10"}`}>
                    {course.level}
                  </div>
                  {course.seats && <div className="text-xs font-bold bg-white/10 px-3 py-1 rounded-full text-white backdrop-blur-md border border-white/5">{course.seats}</div>}
                </div>
                
                <h3 className={`text-xl md:text-2xl font-extrabold mb-4 leading-tight ${course.title.includes("Bootcamp") ? "text-transparent bg-clip-text bg-gradient-to-r from-white to-electric-blue" : "text-white group-hover:text-teal-green transition-colors duration-300"}`}>
                  {course.title}
                </h3>
                <p className="text-cyan-50/70 font-light text-sm md:text-base mb-6 leading-relaxed">
                  {course.desc}
                </p>
                
                {course.features && (
                  <ul className="mb-6 space-y-3">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-cyan-50/80 flex items-start group/item">
                        <span className="w-5 h-5 mt-0.5 rounded-full bg-electric-blue/10 text-electric-blue flex items-center justify-center mr-3 flex-shrink-0 group-hover/item:bg-electric-blue group-hover/item:text-dark-black transition-colors duration-300">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        </span>
                        <span className="group-hover/item:text-white transition-colors duration-300 leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex justify-between items-end pt-6 border-t border-white/10 mt-auto relative z-10">
                <div className="flex flex-col justify-end">
                  <span className="text-xs uppercase tracking-widest font-bold text-white/40 mb-1">{course.duration}</span>
                  {course.price && <span className="text-xl font-extrabold text-teal-green drop-shadow-[0_0_10px_rgba(0,255,198,0.3)]">{course.price}</span>}
                </div>
                
                <div className="flex flex-col items-end">
                  {!course.title.includes("Bootcamp") && (
                    <span className="text-white/70 font-bold group-hover:text-electric-blue transition-colors cursor-pointer text-sm md:text-base flex items-center gap-2">
                      Explore <span className="transform group-hover:translate-x-2 transition-transform duration-300">→</span>
                    </span>
                  )}
                  {course.title.includes("Bootcamp") && (
                    <button onClick={() => handleApply(course.title)} className="px-5 py-2.5 bg-gradient-to-r from-electric-blue to-teal-green text-dark-black text-sm font-extrabold rounded-xl hover:shadow-[0_0_25px_rgba(0,229,255,0.6)] transition-all transform hover:-translate-y-1 animate-pulse flex items-center gap-2 relative overflow-hidden group/btn cursor-pointer">
                      <span className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                      <span className="relative z-10">Join Now</span>
                      <svg className="w-4 h-4 relative z-10 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </button>
                  )}
                </div>
              </div>
              
              {/* Background hover effect flare */}
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-teal-green/20 blur-[50px] rounded-full group-hover:bg-electric-blue/30 transition-colors duration-700 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
      <ApplicationModal isOpen={modalOpen} onClose={() => setModalOpen(false)} type="course" courseName={selectedCourse} />
    </section>
  );
}

export function ProjectsSection() {
  const projects = [
    {
      title: "Automated Voice Agent",
      desc: "Customer support for booking and lead generation for a Tourist Planner company."
    },
    {
      title: "Admission Suggestor",
      desc: "AI-based platform to help students after class 10 & 12 find the best college and courses across all departments. Spreads awareness about niche programs to avoid generic course selection."
    },
    {
      title: "Lead Generation Chatbot",
      desc: "Website chatbot for lead generation. Extracts user questions, redirects users to desired pages or products, and maximizes engagement and purchases."
    }
  ];

  return (
    <section id="projects" className="py-24 md:py-32 relative border-t border-white/5 bg-dark-black z-20 overflow-hidden">
      <div className="absolute inset-0 bg-electric-blue/5 blur-[150px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none" />
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <SectionHeading title={<>Innovation In <span className="text-teal-green drop-shadow-[0_0_15px_rgba(0,255,198,0.4)]">Action</span></>} subtitle="Real-world applications built by the AlgorithmazeAI community." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {projects.map((project, i) => (
            <div key={i} className="glass-ui !p-0 overflow-hidden group flex flex-col">
              <div className="h-48 bg-white/5 relative overflow-hidden flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 to-teal-green/20 mix-blend-overlay group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 flex items-center justify-center font-bold text-white/20 text-2xl tracking-widest">PROJECT_{i + 1}</div>
              </div>
              <div className="p-8 flex-grow">
                <h3 className="text-xl font-bold text-white mb-4">{project.title}</h3>
                <p className="text-cyan-50/70 font-light text-sm leading-relaxed">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InternshipSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="internships" className="py-24 md:py-32 relative border-t border-white/5 bg-dark-black z-20">
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <div className="glass-ui !p-12 md:!p-20 relative overflow-hidden group">
           <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/10 to-teal-green/10" />
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-xl">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Launch Your Career</h2>
                <p className="text-lg text-cyan-50/80 font-light mb-8">Join our intensive 6-month internship program. Work on cutting-edge AI and robotics projects, mentored by top engineers in the industry.</p>
                <button onClick={() => setModalOpen(true)} className="px-8 py-3 bg-white text-dark-black font-bold rounded-full hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all cursor-pointer">Claim Your Spot</button>
              </div>
              <div className="w-full md:w-1/3 aspect-square bg-white/5 rounded-full flex items-center justify-center border border-white/10 shadow-[0_0_50px_rgba(0,229,255,0.2)]">
                <div className="text-center">
                  <div className="text-5xl font-extrabold text-electric-blue mb-2">100%</div>
                  <div className="text-sm font-bold tracking-widest text-white/50 uppercase">Placement Rate</div>
                </div>
              </div>
           </div>
        </div>
      </div>
      <ApplicationModal isOpen={modalOpen} onClose={() => setModalOpen(false)} type="internship" />
    </section>
  );
}

import { Brain, Cpu, Rocket, Shield, Zap, Globe } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: <Brain className="w-8 h-8 text-electric-blue" />,
      title: "AI-Driven Learning",
      desc: "Our curriculum is powered by the latest AI research, ensuring you stay ahead of the curve."
    },
    {
      icon: <Cpu className="w-8 h-8 text-teal-green" />,
      title: "Real-World Hardware",
      desc: "Work with real robotics and IoT devices to bridge the gap between code and reality."
    },
    {
      icon: <Rocket className="w-8 h-8 text-electric-blue" />,
      title: "Career Acceleration",
      desc: "Get fast-tracked into top-tier tech roles with our specialized placement assistance."
    },
    {
      icon: <Shield className="w-8 h-8 text-teal-green" />,
      title: "Ethical AI Focus",
      desc: "Learn to build responsible AI systems that prioritize human safety and ethics."
    },
    {
      icon: <Zap className="w-8 h-8 text-electric-blue" />,
      title: "Agentic AI Mastery",
      desc: "Master the art of building autonomous AI agents that can think and act independently."
    },
    {
      icon: <Globe className="w-8 h-8 text-teal-green" />,
      title: "Global Community",
      desc: "Connect with a worldwide network of AI enthusiasts and industry leaders."
    }
  ];

  return (
    <section id="features" className="py-24 md:py-32 relative border-t border-white/5 bg-dark-black z-20">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.05)_0%,transparent_70%)] pointer-events-none" />
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <SectionHeading 
          title={<>Why Choose <span className="text-electric-blue drop-shadow-[0_0_15px_rgba(0,229,255,0.4)]">AlgorithmazeAI?</span></>} 
          subtitle="Discover the unique features that make us the leading AI education platform." 
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="glass-ui !p-8 group hover:-translate-y-2 transition-all duration-300 border border-white/5 hover:border-electric-blue/30 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-electric-blue/5 blur-2xl rounded-full group-hover:bg-electric-blue/10 transition-colors" />
              <div className="mb-6 p-4 bg-white/5 rounded-2xl w-max group-hover:scale-110 transition-transform duration-500">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-electric-blue transition-colors">{feature.title}</h3>
              <p className="text-cyan-50/60 font-light text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


export function TeamSection() {
  const team = [
    {
      name: "Antony Robinson S",
      roles: ["Founder & CEO", "AI & Technology Subject Matter Expert"],
      image: "/images/AR Photo.jpg"
    },
    {
      name: "Lindo Mekloria",
      roles: ["Operations & Marketing Manager"],
      image: "/images/mek.jpg"
    },
    {
      name: "Prajesh R",
      roles: ["Junior Innovation Associate"]
    }
  ];

  return (
    <section id="team" className="py-24 md:py-32 relative border-t border-white/5 bg-dark-black z-20">
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <SectionHeading title={<>The <span className="text-electric-blue drop-shadow-[0_0_15px_rgba(0,229,255,0.4)]">Masterminds</span></>} subtitle="The visionaries and engineers behind AlgorithmazeAI." />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {team.map((member, i) => (
            <div key={i} className="glass-ui !p-6 text-center group flex flex-col items-center">
              <div className="w-40 h-40 mx-auto rounded-2xl bg-white/5 mb-6 border border-white/20 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.7)] overflow-hidden relative transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-10px_rgba(0,229,255,0.2)]">
                {member.image && (
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover object-center relative z-10 transition-transform duration-700 group-hover:scale-110" />
                )}
                <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 to-teal-green/20 group-hover:opacity-100 opacity-0 transition-opacity duration-500 z-20 pointer-events-none mix-blend-overlay" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
              <div className="flex flex-col space-y-1 mb-4">
                {member.roles.map((role, idx) => (
                  <p key={idx} className="text-teal-green text-sm font-bold">{role}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const res = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, message })
      });
      
      if (res.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative border-t border-white/5 bg-dark-black z-20">
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <div className="max-w-6xl mx-auto glass-ui !p-8 md:!p-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Get in Touch</h2>
            <p className="text-cyan-50/70">Ready to start your journey with us? Visit us or send a message.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <input required type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-electric-blue transition-colors" />
                <input required type="email" pattern="[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$" title="Please enter a valid email address" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-electric-blue transition-colors" />
                <input required type="tel" pattern="[0-9]{10}" maxLength={10} title="Please enter exactly 10 digits" placeholder="Mobile Number" value={phone} onChange={e => setPhone(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-electric-blue transition-colors" />
              </div>
              <textarea required placeholder="Your Message" rows={5} value={message} onChange={e => setMessage(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-electric-blue transition-colors resize-none" />
              
              {status === 'success' && <p className="text-teal-green text-sm font-bold animate-bounce">Message sent successfully! We will get back to you soon.</p>}
              {status === 'error' && <p className="text-red-400 text-sm font-bold">Something went wrong. Please try again.</p>}
              
              <button disabled={status === 'loading'} className="w-full py-4 bg-gradient-to-r from-electric-blue to-teal-green text-dark-black font-extrabold rounded-xl shadow-[0_0_20px_rgba(0,229,255,0.4)] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] transition-all flex justify-center items-center">
                {status === 'loading' ? (
                  <svg className="animate-spin h-5 w-5 text-dark-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                ) : "Send Message"}
              </button>
            </form>

            {/* Address & Map */}
            <div className="flex flex-col space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Our Headquarters</h3>
                <p className="text-cyan-50/70 font-light leading-relaxed text-sm md:text-base">
                  8/144 Aliya Complex, Gundur Burma Colony,<br />
                  (Near OFT Arch / Mathur Roundana)<br />
                  Trichy - Pudukkottai Main Road,<br />
                  Trichy - 620 007
                </p>
                
                <div className="mt-6 flex flex-col space-y-3">
                  <div className="flex items-center space-x-3 text-electric-blue">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                    </svg>
                    <span className="font-bold">+91 80567 18691</span>
                  </div>
                  
                  <div className="flex items-center space-x-3 text-electric-blue ml-1">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="font-bold ml-3">0431 - 2500513</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons & Google Map Embedded Iframe */}
              <div className="w-full flex flex-col space-y-4">
                <a href="https://www.google.com/maps/dir/?api=1&destination=10.718003538810212,78.72324489861384" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-electric-blue/10 hover:border-electric-blue transition-all group w-max">
                  <svg className="w-5 h-5 text-electric-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-white group-hover:text-electric-blue font-bold text-sm">Get Directions</span>
                </a>
                
                <div className="w-full h-56 rounded-xl overflow-hidden border border-white/10 shadow-[0_0_20px_rgba(0,255,198,0.1)]">
                  <iframe 
                    src="https://maps.google.com/maps?q=10.718003538810212,78.72324489861384&hl=en&z=15&output=embed" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={false} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="AlgorithmazeAI Location"
                    className="grayscale invert opacity-80 hover:opacity-100 transition-opacity duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
