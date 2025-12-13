import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div className="page-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Contact Us</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>
          Have questions? We'd love to hear from you.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem' }}>
        <div>
           <div className="glass-panel" style={{ padding: '2rem' }}>
              <h3 style={{ marginBottom: '2rem' }}>Get in Touch</h3>
              
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                 <div style={{ width: '40px', height: '40px', background: 'rgba(245, 201, 88, 0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Mail size={20} color="var(--primary)" />
                 </div>
                 <div>
                    <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Email</div>
                    <div style={{ color: 'var(--text-muted)' }}>support@startconnect.com</div>
                    <div style={{ color: 'var(--text-muted)' }}>partners@startconnect.com</div>
                 </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                 <div style={{ width: '40px', height: '40px', background: 'rgba(245, 201, 88, 0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Phone size={20} color="var(--primary)" />
                 </div>
                 <div>
                    <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Phone</div>
                    <div style={{ color: 'var(--text-muted)' }}>+1 (555) 123-4567</div>
                    <div style={{ color: 'var(--text-muted)' }}>Mon-Fri, 9am-6pm EST</div>
                 </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                 <div style={{ width: '40px', height: '40px', background: 'rgba(245, 201, 88, 0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <MapPin size={20} color="var(--primary)" />
                 </div>
                 <div>
                    <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Office</div>
                    <div style={{ color: 'var(--text-muted)' }}>
                        123 Innovation Drive<br/>
                        Tech Valley, CA 94025
                    </div>
                 </div>
              </div>
           </div>
        </div>

        <div className="glass-panel" style={{ padding: '3rem' }}>
           <h3 style={{ marginBottom: '1.5rem' }}>Send Message</h3>
           <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div className="input-group" style={{ margin: 0 }}>
                    <label>Your Name</label>
                    <input 
                        type="text" 
                        value={formData.name} 
                        onChange={e => setFormData({...formData, name: e.target.value})} 
                        required 
                        placeholder="John Doe"
                    />
                  </div>
                  <div className="input-group" style={{ margin: 0 }}>
                    <label>Email Address</label>
                    <input 
                        type="email" 
                        value={formData.email} 
                        onChange={e => setFormData({...formData, email: e.target.value})} 
                        required 
                        placeholder="john@example.com"
                    />
                  </div>
              </div>
              
              <div className="input-group">
                 <label>Subject</label>
                 <select 
                    value={formData.subject} 
                    onChange={e => setFormData({...formData, subject: e.target.value})}
                    style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', color: 'white', padding: '0.75rem', borderRadius: '0.5rem', width: '100%' }}
                 >
                    <option value="">Select a topic</option>
                    <option value="Support">General Support</option>
                    <option value="Partnership">Partnership Inquiry</option>
                    <option value="Feedback">Platform Feedback</option>
                 </select>
              </div>

              <div className="input-group">
                 <label>Message</label>
                 <textarea 
                    value={formData.message} 
                    onChange={e => setFormData({...formData, message: e.target.value})} 
                    required 
                    rows={5} 
                    placeholder="How can we help you?"
                 />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={18} style={{ marginRight: '0.5rem' }} /> Send Message
              </button>
           </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
