
const request = require('supertest');
const app = require('../app');
const User = require('../models/User');
const Task = require('../models/Task');

jest.mock('../config/socket', () => ({
    getIO: jest.fn(() => ({
        to: jest.fn(() => ({
            emit: jest.fn()
        }))
    }))
}));

describe('Task CRUD API Tests', () => {
    let adminAgent;
    let memberAgent;
    let adminUser;
    let memberUser;
    let task;

    beforeEach(async () => {
        adminAgent = request.agent(app);
        memberAgent = request.agent(app);

        adminUser = await User.create({
            name: 'Task Admin',
            email: 'taskadmin@example.com',
            password: 'admin123',
            role: 'admin'
        });

        memberUser = await User.create({
            name: 'Task Member',
            email: 'taskmember@example.com',
            password: 'member123',
            role: 'member'
        });

        await adminAgent.post('/api/auth/login').send({
            email: 'taskadmin@example.com',
            password: 'admin123'
        });

        await memberAgent.post('/api/auth/login').send({
            email: 'taskmember@example.com',
            password: 'member123'
        });

        task = await Task.create({
            title: 'Test Inventory Task',
            description: 'Test task description',
            status: 'Pending',
            assignedTo: memberUser._id
        });
    });

    test('POST /api/tasks - should create a new task', async () => {
        const response = await adminAgent
            .post('/api/tasks')
            .send({
                title: 'New Inventory Task',
                description: 'Created through API',
                status: 'Pending',
                assignedTo: memberUser._id
            });

        expect(response.status).toBe(201);
        expect(response.body.title).toBe('New Inventory Task');
        expect(response.body.status).toBe('Pending');
    });

    test('GET /api/tasks - should return all tasks', async () => {
        const response = await adminAgent.get('/api/tasks');

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBe(1);
    });

    test('GET /api/tasks/:id - should return a single task', async () => {
        const response = await adminAgent
            .get(`/api/tasks/${task._id}`);

        expect(response.status).toBe(200);
        expect(response.body.title).toBe('Test Inventory Task');
    });

    test('PUT /api/tasks/:id - should update a task', async () => {
        const response = await adminAgent
            .put(`/api/tasks/${task._id}`)
            .send({
                title: 'Updated Inventory Task',
                status: 'In Progress'
            });

        expect(response.status).toBe(200);
        expect(response.body.title).toBe('Updated Inventory Task');
        expect(response.body.status).toBe('In Progress');
    });

    test('DELETE /api/tasks/:id - should delete a task', async () => {
        const response = await adminAgent
            .delete(`/api/tasks/${task._id}`);

        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Task deleted successfully');

        const deletedTask = await Task.findById(task._id);
        expect(deletedTask).toBeNull();
    });

    test('GET /api/tasks - should allow members to view tasks', async () => {
        const response = await memberAgent.get('/api/tasks');

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    test('POST /api/tasks - should deny task creation by a member', async () => {
        const response = await memberAgent
            .post('/api/tasks')
            .send({
                title: 'Member Task'
            });

        expect(response.status).toBe(403);
    });

    test('PUT /api/tasks/:id - should deny task update by a member', async () => {
        const response = await memberAgent
            .put(`/api/tasks/${task._id}`)
            .send({
                title: 'Member Updated Task'
            });

        expect(response.status).toBe(403);
    });

    test('DELETE /api/tasks/:id - should deny task deletion by a member', async () => {
        const response = await memberAgent
            .delete(`/api/tasks/${task._id}`);

        expect(response.status).toBe(403);
    });

    test('GET /api/tasks - should reject unauthenticated user', async () => {
        const response = await request(app).get('/api/tasks');

        expect(response.status).toBe(401);
    });
});
