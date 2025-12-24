import React from 'react';
import { Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Message = ({ message, onDelete }) => {
  const { user } = useAuth();
  const isOwnMessage = user?._id === message.senderId._id || user?._id === message.senderId;
  
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarUrl = () => {
    const sender = message.senderId;
    if (typeof sender === 'object' && sender.profilePicture) {
      return sender.profilePicture;
    }
    return null;
  };

  const getSenderName = () => {
    const sender = message.senderId;
    if (typeof sender === 'object' && sender.name) {
      return sender.name;
    }
    return 'Unknown User';
  };

  const senderName = getSenderName();
  const avatarUrl = getAvatarUrl();

  if (message.isDeleted) {
    return (
      <div className={`message-container ${isOwnMessage ? 'own-message' : ''}`}>
        <div className="message-content deleted-message">
          <span className="deleted-text">This message was deleted</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`message-container ${isOwnMessage ? 'own-message' : ''}`}>
      {!isOwnMessage && (
        <div className="message-avatar">
          {avatarUrl ? (
            <img src={avatarUrl} alt={senderName} className="avatar-img" />
          ) : (
            <div className="avatar-placeholder">
              {getInitials(senderName)}
            </div>
          )}
        </div>
      )}
      
      <div className="message-bubble-wrapper">
        {!isOwnMessage && (
          <div className="message-sender-name">{senderName}</div>
        )}
        <div className={`message-bubble ${isOwnMessage ? 'own-bubble' : 'other-bubble'}`}>
          <div className="message-text">{message.text}</div>
          <div className="message-footer">
            <span className="message-time">{formatTime(message.timestamp)}</span>
            {isOwnMessage && onDelete && (
              <button
                className="message-delete-btn"
                onClick={() => onDelete(message._id)}
                aria-label="Delete message"
                title="Delete message"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      {isOwnMessage && (
        <div className="message-avatar own-avatar">
          {avatarUrl ? (
            <img src={avatarUrl} alt={senderName} className="avatar-img" />
          ) : (
            <div className="avatar-placeholder">
              {getInitials(senderName)}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Message;

