
const request = require('supertest');
const app = require('../app');
const User = require('../models/User');

jest.mock('../config/socket', () => ({
    getIO: jest.fn(() => ({
        to: jest.fn(() => ({
            emit: jest.fn()
        }))
    }))
}));

describe('User CRUD API Tests', () => {
    let adminAgent;
    let memberAgent;
    let adminUser;
    let createdUserId;

    beforeEach(async () => {
        adminAgent = request.agent(app);
        memberAgent = request.agent(app);

        adminUser = await User.create({
            name: 'Test Admin',
            email: 'admin@example.com',
            password: 'admin123',
            role: 'admin'
        });

        await User.create({
            name: 'Test Member',
            email: 'member@example.com',
            password: 'member123',
            role: 'member'
        });

        await adminAgent.post('/api/auth/login').send({
            email: 'admin@example.com',
            password: 'admin123'
        });

        await memberAgent.post('/api/auth/login').send({
            email: 'member@example.com',
            password: 'member123'
        });
    });

    test('POST /api/users - should create a new user', async () => {
        const response = await adminAgent
            .post('/api/users')
            .send({
                name: 'New User',
                email: 'newuser@example.com',
                password: 'user123',
                role: 'member'
            });

        expect(response.status).toBe(201);
        expect(response.body.name).toBe('New User');
        expect(response.body.email).toBe('newuser@example.com');
    });

    test('GET /api/users - should return all users', async () => {
        const response = await adminAgent.get('/api/users');

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBe(2);
    });

    test('GET /api/users/:id - should return a single user', async () => {
        const response = await adminAgent
            .get(`/api/users/${adminUser._id}`);

        expect(response.status).toBe(200);
        expect(response.body.email).toBe('admin@example.com');
    });

    test('PUT /api/users/:id - should update a user', async () => {
        const response = await adminAgent
            .put(`/api/users/${adminUser._id}`)
            .send({
                name: 'Updated Admin'
            });

        expect(response.status).toBe(200);
        expect(response.body.name).toBe('Updated Admin');
    });

    test('DELETE /api/users/:id - should delete a user', async () => {
        const response = await adminAgent
            .delete(`/api/users/${adminUser._id}`);

        expect(response.status).toBe(200);
        expect(response.body.message).toBe('User deleted successfully');

        const deletedUser = await User.findById(adminUser._id);
        expect(deletedUser).toBeNull();
    });

    test('GET /api/users - should deny access to a member', async () => {
        const response = await memberAgent.get('/api/users');

        expect(response.status).toBe(403);
    });

    test('GET /api/users - should reject unauthenticated user', async () => {
        const response = await request(app).get('/api/users');

        expect(response.status).toBe(401);
    });
});
