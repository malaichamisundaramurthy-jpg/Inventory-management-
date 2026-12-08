
const request = require('supertest');
const app = require('../app');

describe('Auth API Tests', () => {
    let agent;

    beforeEach(() => {
        agent = request.agent(app);
    });

    test('POST /api/auth/register - should register a new user', async () => {
        const response = await agent
            .post('/api/auth/register')
            .send({
                name: 'Test User',
                email: 'test@example.com',
                password: 'test123'
            });

        expect(response.status).toBe(201);
    });

    test('POST /api/auth/register - should reject duplicate email', async () => {
        const user = {
            name: 'Test User',
            email: 'duplicate@example.com',
            password: 'test123'
        };

        await agent.post('/api/auth/register').send(user);

        const response = await agent
            .post('/api/auth/register')
            .send(user);

        expect(response.status).toBe(409);
    });

    test('POST /api/auth/register - should reject missing fields', async () => {
        const response = await agent
            .post('/api/auth/register')
            .send({
                name: 'Test User'
            });

        expect(response.status).toBe(400);
    });

    test('POST /api/auth/login - should login with valid credentials', async () => {
        await agent
            .post('/api/auth/register')
            .send({
                name: 'Login User',
                email: 'login@example.com',
                password: 'test123'
            });

        const response = await agent
            .post('/api/auth/login')
            .send({
                email: 'login@example.com',
                password: 'test123'
            });

        expect(response.status).toBe(200);
        expect(response.headers['set-cookie']).toBeDefined();
    });

    test('POST /api/auth/login - should reject invalid password', async () => {
        await agent
            .post('/api/auth/register')
            .send({
                name: 'Login User',
                email: 'wrong@example.com',
                password: 'test123'
            });

        const response = await agent
            .post('/api/auth/login')
            .send({
                email: 'wrong@example.com',
                password: 'wrong123'
            });

        expect(response.status).toBe(401);
    });

    test('GET /api/auth/me - should reject unauthenticated user', async () => {
        const response = await agent.get('/api/auth/me');

        expect(response.status).toBe(401);
    });

    test('GET /api/auth/me - should return logged-in user', async () => {
        await agent
            .post('/api/auth/register')
            .send({
                name: 'Profile User',
                email: 'profile@example.com',
                password: 'test123'
            });

        await agent
            .post('/api/auth/login')
            .send({
                email: 'profile@example.com',
                password: 'test123'
            });

        const response = await agent.get('/api/auth/me');

        expect(response.status).toBe(200);
    });

    test('POST /api/auth/logout - should logout user', async () => {
        const response = await agent.post('/api/auth/logout');

        expect(response.status).toBe(200);
    });
});
