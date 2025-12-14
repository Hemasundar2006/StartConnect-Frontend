import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { startupApi } from '../api/endpoints';
import { Plus, Users, Send, Settings, Image as ImageIcon, X, Upload } from 'lucide-react';

const StartupDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('post');
  const fileInputRef = useRef(null);
  
  // Post State
  const [postData, setPostData] = useState({ title: '', content: '', tags: '' });
  const [selectedImages, setSelectedImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [uploading, setUploading] = useState(false);
  
  // Invite State
  const [inviteEmail, setInviteEmail] = useState('');

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    
    // Validate file count (max 5)
    if (selectedImages.length + files.length > 5) {
      alert('You can only upload up to 5 images per post');
      return;
    }
    
    // Validate file types and sizes
    const validFiles = files.filter(file => {
      const isValidType = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'].includes(file.type);
      const isValidSize = file.size <= 5 * 1024 * 1024; // 5MB
      
      if (!isValidType) {
        alert(`${file.name} is not a valid image type. Please use JPEG, PNG, GIF, or WebP.`);
        return false;
      }
      if (!isValidSize) {
        alert(`${file.name} is too large. Maximum size is 5MB.`);
        return false;
      }
      return true;
    });
    
    if (validFiles.length === 0) return;
    
    // Add to selected images
    setSelectedImages(prev => [...prev, ...validFiles]);
    
    // Create previews
    validFiles.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews(prev => [...prev, { file, preview: reader.result }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    console.log('Create post form submitted', postData);
    setUploading(true);
    
    try {
      // Create FormData
      const formData = new FormData();
      formData.append('title', postData.title);
      formData.append('content', postData.content);
      
      // Handle tags
      if (postData.tags.trim()) {
        const tagsArray = postData.tags.split(',').map(t => t.trim()).filter(t => t);
        formData.append('tags', JSON.stringify(tagsArray));
      }
      
      // Append images
      selectedImages.forEach((image, index) => {
        formData.append('images', image);
      });
      
      await startupApi.createPost(formData);
      alert('Post created successfully! It will be reviewed by an admin.');
      
      // Reset form
      setPostData({ title: '', content: '', tags: '' });
      setSelectedImages([]);
      setImagePreviews([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      console.error(err);
      const errorData = err.response?.data || {};
      const errorCode = errorData.code;
      let errorMessage = 'Error creating post';
      
      if (err.response?.status === 400) {
        if (errorCode === 'VALIDATION_ERROR' || errorCode === 'MISSING_FIELDS') {
          errorMessage = errorData.message || 'Invalid post data. Please check all required fields.';
        } else {
          errorMessage = errorData.message || 'Invalid post data. Please check all fields.';
        }
      } else if (err.response?.status === 401) {
        errorMessage = 'Please log in to create posts.';
      } else if (err.response?.status === 403) {
        if (errorCode === 'NO_STARTUP_PROFILE') {
          errorMessage = 'Startup profile not found. Please complete your startup registration first by visiting your profile page.';
        } else {
          errorMessage = errorData.message || 'You do not have permission to create posts.';
        }
      } else if (err.response?.status === 500) {
        errorMessage = errorData.message || 'Server error. Please try again later or contact support.';
        if (errorData.suggestion) {
          errorMessage += `\n\n${errorData.suggestion}`;
        }
      } else {
        errorMessage = errorData.message || 'Failed to create post. Please try again.';
      }
      
      alert(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  const handleInvite = async (e) => {
    e.preventDefault();
    console.log('Invite form submitted', inviteEmail);
    try {
      await startupApi.inviteMember(inviteEmail);
      alert('Invitation sent successfully!');
      setInviteEmail('');
    } catch (err) {
      console.error(err);
      const errorData = err.response?.data || {};
      const errorCode = errorData.code;
      let errorMessage = 'Error sending invitation';
      
      if (err.response?.status === 403) {
        if (errorCode === 'NO_STARTUP_PROFILE') {
          errorMessage = 'Startup profile not found. Please complete your startup registration first. You can do this by visiting your profile page.';
        } else if (errorCode === 'NOT_TEAM_LEADER') {
          errorMessage = 'You are not a team leader. The team may not have been created during registration. Please contact support or try registering again.';
        } else {
          errorMessage = errorData.message || 'You do not have permission to invite members. Only startup leaders can send invitations.';
        }
      } else if (err.response?.status === 400) {
        errorMessage = errorData.message || 'Invalid email address. Please check and try again.';
      } else if (err.response?.status === 404) {
        errorMessage = errorData.message || 'Startup profile not found. Please complete your profile first.';
      } else {
        errorMessage = errorData.message || 'Failed to send invitation. Please try again.';
      }
      
      alert(errorMessage);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Startup Dashboard</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            className={`btn ${activeTab === 'post' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('post')}
          >
            <Plus size={16} /> New Post
          </button>
          <button 
            className={`btn ${activeTab === 'team' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('team')}
          >
            <Users size={16} /> Team
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => navigate('/startup/profile')}
          >
            <Settings size={16} /> Profile
          </button>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        {activeTab === 'post' ? (
          <div>
            <h2>Create New Opportunity</h2>
            <form onSubmit={handleCreatePost}>
               <div className="input-group">
                 <label>Title</label>
                 <input 
                   value={postData.title} 
                   onChange={e => setPostData({...postData, title: e.target.value})} 
                   required 
                   placeholder="e.g. Seeking Frontend Interns" 
                   disabled={uploading}
                 />
               </div>
               <div className="input-group">
                 <label>Description</label>
                 <textarea 
                   value={postData.content} 
                   onChange={e => setPostData({...postData, content: e.target.value})} 
                   required 
                   rows={5} 
                   placeholder="Describe the role or update..." 
                   disabled={uploading}
                 />
               </div>
               <div className="input-group">
                 <label>Tags (comma separated)</label>
                 <input 
                   value={postData.tags} 
                   onChange={e => setPostData({...postData, tags: e.target.value})} 
                   placeholder="Internship, React, Remote" 
                   disabled={uploading}
                 />
               </div>
               
               {/* Image Upload Section */}
               <div className="input-group">
                 <label>Images (Optional, max 5 images, 5MB each)</label>
                 <div style={{ 
                   border: '2px dashed var(--glass-border)', 
                   borderRadius: 'var(--radius-md)',
                   padding: '1.5rem',
                   textAlign: 'center',
                   cursor: 'pointer',
                   transition: 'all 0.3s ease',
                   background: selectedImages.length > 0 ? 'rgba(245, 201, 88, 0.05)' : 'transparent'
                 }}
                 onClick={() => !uploading && fileInputRef.current?.click()}
                 onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
                 onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--glass-border)'}
                 >
                   <input
                     ref={fileInputRef}
                     type="file"
                     accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                     multiple
                     onChange={handleImageSelect}
                     style={{ display: 'none' }}
                     disabled={uploading || selectedImages.length >= 5}
                   />
                   <Upload size={32} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
                   <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                     Click to upload images or drag and drop
                   </p>
                   <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                     {selectedImages.length}/5 images selected • JPEG, PNG, GIF, WebP • Max 5MB each
                   </p>
                 </div>
                 
                 {/* Image Previews */}
                 {imagePreviews.length > 0 && (
                   <div className="image-preview-grid">
                     {imagePreviews.map((preview, index) => (
                       <div key={index} className="image-preview-item">
                         <img 
                           src={preview.preview} 
                           alt={`Preview ${index + 1}`}
                         />
                         <button
                           type="button"
                           onClick={() => removeImage(index)}
                           className="image-preview-remove"
                           aria-label="Remove image"
                         >
                           <X size={16} />
                         </button>
                         <div className="image-preview-size">
                           {(selectedImages[index].size / 1024 / 1024).toFixed(2)} MB
                         </div>
                       </div>
                     ))}
                   </div>
                 )}
               </div>
               
               <button 
                 type="submit" 
                 className="btn btn-primary" 
                 disabled={uploading}
                 style={{ opacity: uploading ? 0.6 : 1 }}
               >
                 {uploading ? (
                   <>Uploading...</>
                 ) : (
                   <><Send size={16} /> Publish Post</>
                 )}
               </button>
            </form>
          </div>
        ) : (
          <div>
             <h2>Team Management</h2>
             <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>Invite new members to join your startup's team.</p>
             <form onSubmit={handleInvite} style={{ maxWidth: '500px' }}>
                <div className="input-group">
                  <label>Member Email</label>
                  <input type="email" value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} required placeholder="colleague@example.com" />
                </div>
                <button type="submit" className="btn btn-primary">Send Invitation</button>
             </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default StartupDashboard;
