import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getAdmissions, getContacts } from '../utils/storage';
import { LogOut, Users, MessageSquare, LayoutDashboard, Search } from 'lucide-react';
import clsx from 'clsx';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('admissions');
  const [admissions, setAdmissions] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const isAuth = localStorage.getItem('sdsahss_admin_auth');
    if (!isAuth) {
      navigate('/admin');
    } else {
      setAdmissions(getAdmissions() || []);
      setContacts(getContacts() || []);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('sdsahss_admin_auth');
    navigate('/admin');
  };

  const filteredAdmissions = admissions.filter(a => 
    a.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    a.lastName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    a.referenceNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-primary text-white flex flex-col shadow-xl z-20 sticky top-0 md:h-screen">
        <div className="p-6 border-b border-white/10 text-center md:text-left">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary font-serif font-bold text-xl mb-4 mx-auto md:mx-0">
            SD
          </div>
          <h2 className="font-serif font-bold text-xl">Admin Panel</h2>
          <p className="text-white/60 text-xs uppercase tracking-widest mt-1">Dashboard</p>
        </div>
        
        <nav className="flex-1 p-4 flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab('admissions')}
            className={clsx(
              "flex items-center gap-3 p-3 rounded-xl transition-colors font-medium",
              activeTab === 'admissions' ? "bg-accent text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
            )}
          >
            <Users size={20} /> Admissions
          </button>
          <button 
            onClick={() => setActiveTab('contacts')}
            className={clsx(
              "flex items-center gap-3 p-3 rounded-xl transition-colors font-medium",
              activeTab === 'contacts' ? "bg-accent text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
            )}
          >
            <MessageSquare size={20} /> Messages
          </button>
        </nav>
        
        <div className="p-4 border-t border-white/10 mt-auto">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 p-3 w-full text-left rounded-xl transition-colors font-medium text-white/70 hover:bg-white/10 hover:text-white"
          >
            <LogOut size={20} /> Logout
          </button>
          <div className="mt-4 text-center">
             <Link to="/" className="text-xs text-accent hover:underline">View Live Site</Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h1 className="text-3xl font-serif font-bold text-primary flex items-center gap-3">
            <LayoutDashboard className="text-accent" size={32} />
            {activeTab === 'admissions' ? 'Admission Applications' : 'Contact Messages'}
          </h1>
          
          {activeTab === 'admissions' && (
            <div className="relative w-full md:w-64">
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 bg-white"
              />
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            </div>
          )}
        </div>

        {/* Admissions View */}
        {activeTab === 'admissions' && (
          <div className="bg-white rounded-2xl shadow-sm border border-beige/40 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead>
                  <tr className="bg-background border-b border-beige/40 text-sm uppercase tracking-wider text-muted font-bold">
                    <th className="p-4">Ref No</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Student Name</th>
                    <th className="p-4">Class</th>
                    <th className="p-4">Guardian Mobile</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAdmissions.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="p-8 text-center text-muted">No applications found.</td>
                    </tr>
                  ) : (
                    filteredAdmissions.slice().reverse().map(app => (
                      <tr key={app.id} className="border-b border-beige/20 hover:bg-background/50 transition-colors">
                        <td className="p-4 font-bold text-primary">{app.referenceNo}</td>
                        <td className="p-4 text-sm text-muted">{new Date(app.submittedAt).toLocaleDateString()}</td>
                        <td className="p-4 font-medium">{app.firstName} {app.lastName}</td>
                        <td className="p-4">Class {app.class}</td>
                        <td className="p-4">{app.mobile}</td>
                        <td className="p-4">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700 border border-yellow-200">
                            {app.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Contacts View */}
        {activeTab === 'contacts' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {contacts.length === 0 ? (
              <div className="col-span-full text-center py-12 bg-white rounded-2xl border border-beige/40 text-muted">
                No messages found.
              </div>
            ) : (
              contacts.slice().reverse().map(msg => (
                <div key={msg.id} className="bg-white p-6 rounded-2xl shadow-sm border border-beige/40">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-primary text-lg">{msg.name}</h3>
                      <p className="text-sm text-muted">{msg.email} | {msg.phone}</p>
                    </div>
                    <span className="text-xs font-bold text-accent bg-accent/10 px-2 py-1 rounded">
                      {new Date(msg.submittedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="bg-background p-4 rounded-xl text-text text-sm leading-relaxed border border-beige/50">
                    "{msg.message}"
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
