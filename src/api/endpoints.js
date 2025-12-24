import client from './client';

export const authApi = {
    register: (data) => client.post('/auth/register', data),
    login: (data) => client.post('/auth/login', data),
    verifyEmail: (token) => client.post('/auth/verify-email', { token }),
};

export const userApi = {
    getProfile: () => client.get('/users/profile'),
};

export const studentApi = {
    // Profile Management (CRUD)
    getMyProfile: () => client.get('/students/profile/me'),
    createProfile: (data) => client.post('/students/profile', data),
    updateProfile: (data) => client.put('/students/profile', data),
    deleteProfile: () => client.delete('/students/profile'),
    
    // Add Profile Sections
    addEducation: (data) => client.post('/students/profile/education', data),
    addExperience: (data) => client.post('/students/profile/experience', data),
    addProject: (data) => client.post('/students/profile/projects', data),
    addSkill: (data) => client.post('/students/profile/skills', data),
    
    // Public Viewing
    getAllStudents: (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return client.get(`/students${queryString ? `?${queryString}` : ''}`);
    },
    getStudentById: (id) => client.get(`/students/${id}`),
};

export const startupApi = {
    // Public/Protected Routes
    list: () => client.get('/startups'),
    getById: (id) => client.get(`/startups/${id}`),
    showCompany: (id) => client.get(`/startups/show/${id}`),
    
    // Protected Routes (Startup Role)
    getMyProfile: () => client.get('/startups/profile/me'),
    updateProfile: (data) => client.put('/startups/profile', data),
    deleteProfile: () => client.delete('/startups/profile'),
    saveAll: (data) => client.post('/startups/save-all', data),
    
    // Journey Management
    updateJourney: (data) => client.put('/startups/journey', data),
    addMilestone: (data) => client.post('/startups/journey/milestones', data),
    addAchievement: (data) => client.post('/startups/journey/achievements', data),
    
    // Posts & Team
    createPost: (formData) => {
        // For FormData, axios automatically sets Content-Type to multipart/form-data
        return client.post('/startups/posts', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
    },
    inviteMember: (email) => client.post('/startups/teams/invite', { email }),
    acceptInvitation: (token, email) => client.get(`/startups/teams/accept-invitation?token=${token}&email=${encodeURIComponent(email)}`),
};

export const feedApi = {
    getPosts: (page = 1, limit = 10, search = '') => client.get(`/feed/posts?page=${page}&limit=${limit}&search=${search}`),
};

export const adminApi = {
    // Post Moderation
    getPendingPosts: () => client.get('/admin/posts/pending'),
    approvePost: (postId) => client.put(`/admin/posts/${postId}/approve`),
    logModeration: (data) => client.post('/admin/moderation/log', data),
    
    // Startup Management
    getAllStartups: (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return client.get(`/admin/startups${queryString ? `?${queryString}` : ''}`);
    },
    getStartupStatistics: () => client.get('/admin/startups/statistics'),
    getStartupDetails: (id) => client.get(`/admin/startups/${id}`),
    updateVerification: (id, data) => client.put(`/admin/startups/${id}/verify`, data),
};

// Chat API - Uses localhost:5000 (different from main API)
// Note: These use fetch directly in useTeamChat hook, but included here for reference
export const chatApi = {
    // Get chat history for a team
    getChatHistory: (teamId, baseUrl = 'http://localhost:5000') => {
        const token = localStorage.getItem('token');
        return fetch(`${baseUrl}/api/chat/${teamId}`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        }).then(res => res.json());
    },
    
    // Delete a message
    deleteMessage: (messageId, baseUrl = 'http://localhost:5000') => {
        const token = localStorage.getItem('token');
        return fetch(`${baseUrl}/api/chat/message/${messageId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        }).then(res => res.json());
    },
    
    // Mark messages as read
    markAsRead: (teamId, messageIds, baseUrl = 'http://localhost:5000') => {
        const token = localStorage.getItem('token');
        return fetch(`${baseUrl}/api/chat/${teamId}/read`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ messageIds }),
        }).then(res => res.json());
    },
};