import client from './client';

export const authApi = {
    register: (data) => client.post('/auth/register', data),
    login: (data) => client.post('/auth/login', data),
    verifyEmail: (token) => client.post('/auth/verify-email', { token }),
};

export const userApi = {
    getProfile: () => client.get('/users/profile'),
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
    createPost: (data) => client.post('/startups/posts', data),
    inviteMember: (email) => client.post('/startups/teams/invite', { email }),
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
