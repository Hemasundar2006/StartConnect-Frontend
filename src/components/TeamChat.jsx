import React, { useState, useEffect, useRef } from 'react';
import { Send, Wifi, WifiOff, Loader2 } from 'lucide-react';
import { useTeamChat } from '../hooks/useTeamChat';
import { useAuth } from '../context/AuthContext';
import Message from './Message';
import './TeamChat.css';

const TeamChat = ({ teamId }) => {
  const { user } = useAuth();
  const token = localStorage.getItem('token');
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const {
    messages,
    loading,
    error,
    isConnected,
    activeUsersCount,
    typingUsers,
    systemEvents,
    sendMessage,
    deleteMessage,
    handleTyping,
  } = useTeamChat({
    teamId,
    token,
    apiBaseUrl: 'http://localhost:5000',
  });

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = (e) => {
    e.preventDefault();
    if (inputText.trim() && isConnected) {
      sendMessage(inputText);
      setInputText('');
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  const handleInputChange = (e) => {
    setInputText(e.target.value);
    if (e.target.value.trim()) {
      handleTyping();
    }
  };

  const getTypingText = () => {
    if (typingUsers.length === 0) return null;
    if (typingUsers.length === 1) {
      return `${typingUsers[0].userName} is typing...`;
    }
    if (typingUsers.length === 2) {
      return `${typingUsers[0].userName} and ${typingUsers[1].userName} are typing...`;
    }
    return `${typingUsers[0].userName} and ${typingUsers.length - 1} others are typing...`;
  };

  if (!teamId) {
    return (
      <div className="team-chat-container">
        <div className="chat-error">
          <p>No team ID provided. Please select a team to start chatting.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="team-chat-container">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-left">
          <h2 className="chat-title">Team Chat</h2>
          <div className="connection-status">
            <div className={`status-dot ${isConnected ? 'connected' : 'disconnected'}`}>
              {isConnected ? <Wifi size={12} /> : <WifiOff size={12} />}
            </div>
            <span className="status-text">
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
        <div className="chat-header-right">
          <div className="online-count">
            <span className="online-dot"></span>
            <span>{activeUsersCount} online</span>
          </div>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="chat-error-banner">
          <p>{error}</p>
        </div>
      )}

      {/* System Events (join/left/sent) */}
      {systemEvents && systemEvents.length > 0 && (
        <div className="chat-system-events">
          {systemEvents.slice(0, 3).map((evt) => (
            <div key={evt.id} className="chat-system-event">
              {evt.type === 'join' && <span>{evt.userName} joined the chat</span>}
              {evt.type === 'left' && <span>{evt.userName} left the chat</span>}
              {evt.type === 'sent' && <span>Message sent</span>}
            </div>
          ))}
        </div>
      )}

      {/* Messages Area */}
      <div className="chat-messages">
        {loading ? (
          <div className="chat-loading">
            <Loader2 className="spinner" size={24} />
            <p>Loading messages...</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="chat-empty">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <Message
                key={message._id}
                message={message}
                onDelete={deleteMessage}
              />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Typing Indicator */}
      {getTypingText() && (
        <div className="typing-indicator">
          <span>{getTypingText()}</span>
        </div>
      )}

      {/* Input Area */}
      <div className="chat-input-container">
        <form onSubmit={handleSend} className="chat-input-form">
          <input
            ref={inputRef}
            type="text"
            value={inputText}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder={isConnected ? "Type a message..." : "Connecting..."}
            disabled={!isConnected}
            className="chat-input"
            maxLength={1000}
          />
          <button
            type="submit"
            disabled={!isConnected || !inputText.trim()}
            className="chat-send-btn"
            aria-label="Send message"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default TeamChat;

