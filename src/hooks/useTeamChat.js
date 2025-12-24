import { useEffect, useRef, useState, useCallback } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

export const useTeamChat = ({
  teamId,
  token,
  apiBaseUrl = 'http://localhost:5000',
}) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [activeUsersCount, setActiveUsersCount] = useState(0);
  const [activeUsers, setActiveUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [systemEvents, setSystemEvents] = useState([]);

  const socketRef = useRef(null);
  const typingTimeoutsRef = useRef({});

  const loadHistory = useCallback(async () => {
    if (!token || !teamId) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${apiBaseUrl}/api/chat/${teamId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || 'Failed to load chat history');
      }

      const data = await res.json();
      setMessages(data.messages || []);

      // Mark loaded messages as read (fire-and-forget)
      const messageIds = (data.messages || []).map((m) => m._id).filter(Boolean);
      if (messageIds.length) {
        fetch(`${apiBaseUrl}/api/chat/${teamId}/read`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ messageIds }),
        }).catch((markErr) => {
          console.error('Failed to mark messages as read', markErr);
        });
      }
    } catch (err) {
      console.error('Failed to load chat history', err);
      setError(err instanceof Error ? err.message : 'Failed to load chat history');
    } finally {
      setLoading(false);
    }
  }, [apiBaseUrl, teamId, token]);

  useEffect(() => {
    if (!token || !teamId) {
      setIsConnected(false);
      return;
    }

    const socket = io(SOCKET_URL, {
      auth: { token },
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
      setError(null);
      socket.emit('join_team', teamId);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    socket.on('error', (payload) => {
      if (payload?.message) {
        setError(payload.message);
      } else {
        setError('An error occurred with the chat connection.');
      }
    });

    socket.on('receive_message', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    socket.on('active_users', (payload) => {
      if (payload.teamId !== teamId) return;
      setActiveUsers(payload.users || []);
      setActiveUsersCount(payload.count ?? payload.users?.length ?? 0);
    });

    socket.on('user_typing', ({ userId, userName }) => {
      setTypingUsers((prev) => {
        if (prev.some((u) => u.userId === userId)) return prev;
        return [...prev, { userId, userName }];
      });

      if (typingTimeoutsRef.current[userId]) {
        window.clearTimeout(typingTimeoutsRef.current[userId]);
      }

      typingTimeoutsRef.current[userId] = window.setTimeout(() => {
        setTypingUsers((prev) => prev.filter((u) => u.userId !== userId));
        delete typingTimeoutsRef.current[userId];
      }, 1000);
    });

    socket.on('user_stop_typing', ({ userId }) => {
      setTypingUsers((prev) => prev.filter((u) => u.userId !== userId));
      if (typingTimeoutsRef.current[userId]) {
        window.clearTimeout(typingTimeoutsRef.current[userId]);
        delete typingTimeoutsRef.current[userId];
      }
    });

    socket.on('message_deleted', ({ messageId }) => {
      setMessages((prev) =>
        prev.map((m) => (m._id === messageId ? { ...m, isDeleted: true, text: 'This message was deleted' } : m))
      );
    });

    socket.on('user_joined', ({ userId, userName, timestamp }) => {
      setSystemEvents((prev) => [
        {
          id: `join-${userId}-${timestamp || Date.now()}`,
          type: 'join',
          userName,
          timestamp: timestamp || new Date().toISOString(),
        },
        ...prev.slice(0, 9),
      ]);
    });

    socket.on('user_left', ({ userId, userName, timestamp }) => {
      setSystemEvents((prev) => [
        {
          id: `left-${userId}-${timestamp || Date.now()}`,
          type: 'left',
          userName,
          timestamp: timestamp || new Date().toISOString(),
        },
        ...prev.slice(0, 9),
      ]);
    });

    socket.on('message_sent', ({ success, messageId, timestamp }) => {
      if (!success) return;
      setSystemEvents((prev) => [
        {
          id: `sent-${messageId}-${timestamp || Date.now()}`,
          type: 'sent',
          messageId,
          timestamp: timestamp || new Date().toISOString(),
        },
        ...prev.slice(0, 9),
      ]);
    });

    loadHistory();

    return () => {
      socket.emit('leave_team', teamId);
      socket.disconnect();
      socketRef.current = null;
      setIsConnected(false);
      setTypingUsers([]);
      Object.values(typingTimeoutsRef.current).forEach((timeoutId) => {
        window.clearTimeout(timeoutId);
      });
      typingTimeoutsRef.current = {};
    };
  }, [teamId, token, loadHistory]);

  const sendMessage = useCallback(
    (text) => {
      if (!socketRef.current || !text.trim()) return;
      socketRef.current.emit('send_message', { teamId, text: text.trim() });
    },
    [teamId]
  );

  const deleteMessage = useCallback(
    async (messageId) => {
      if (!token) return;
      try {
        const res = await fetch(`${apiBaseUrl}/api/chat/message/${messageId}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) {
          const data = await res.json().catch(() => null);
          throw new Error(data?.message || 'Failed to delete message');
        }
        setMessages((prev) =>
          prev.map((m) => (m._id === messageId ? { ...m, isDeleted: true, text: 'This message was deleted' } : m))
        );
      } catch (err) {
        console.error('Failed to delete message', err);
        setError(err instanceof Error ? err.message : 'Failed to delete message');
      }
    },
    [apiBaseUrl, token]
  );

  const handleTyping = useCallback(() => {
    if (!socketRef.current) return;
    socketRef.current.emit('typing', teamId);
    window.setTimeout(() => {
      socketRef.current?.emit('stop_typing', teamId);
    }, 800);
  }, [teamId]);

  return {
    messages,
    loading,
    error,
    isConnected,
    activeUsersCount,
    activeUsers,
    typingUsers,
    systemEvents,
    sendMessage,
    deleteMessage,
    handleTyping,
  };
};

