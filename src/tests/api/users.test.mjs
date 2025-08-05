import request from 'supertest';
import express from 'express';
import userRoutes from '../../routes/userRoutes.mjs';

// Create a test app
const app = express();
app.use(express.json());
app.use('/api/users', userRoutes);

// Mock the User model
jest.mock('../../models/userModel.mjs', () => ({
  __esModule: true,
  default: {
    findAll: jest.fn().mockResolvedValue([
      { id: 1, name: 'Test User', email: 'test@example.com', age: 30 },
      { id: 2, name: 'Another User', email: 'another@example.com', age: 25 },
    ]),
    findById: jest.fn().mockImplementation((id) => {
      if (id === '1') {
        return Promise.resolve({ id: 1, name: 'Test User', email: 'test@example.com', age: 30 });
      }
      return Promise.resolve(null);
    }),
    create: jest.fn().mockResolvedValue({
      id: 3,
      name: 'New User',
      email: 'new@example.com',
      age: 35,
    }),
    update: jest.fn().mockResolvedValue({
      id: 1,
      name: 'Updated User',
      email: 'updated@example.com',
      age: 31,
    }),
    delete: jest.fn().mockResolvedValue(true),
  },
}));

describe('User API Routes', () => {
  describe('GET /api/users', () => {
    it('should return all users', async () => {
      const res = await request(app).get('/api/users');
      
      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveLength(2);
      expect(res.body[0].name).toEqual('Test User');
    });
  });

  describe('GET /api/users/:id', () => {
    it('should return a single user', async () => {
      const res = await request(app).get('/api/users/1');
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.name).toEqual('Test User');
    });

    it('should return 404 if user not found', async () => {
      const res = await request(app).get('/api/users/999');
      
      expect(res.statusCode).toEqual(404);
    });
  });

  describe('POST /api/users', () => {
    it('should create a new user', async () => {
      const res = await request(app)
        .post('/api/users')
        .send({
          name: 'New User',
          email: 'new@example.com',
          age: 35,
        });
      
      expect(res.statusCode).toEqual(201);
      expect(res.body.name).toEqual('New User');
    });
  });

  describe('PUT /api/users/:id', () => {
    it('should update a user', async () => {
      const res = await request(app)
        .put('/api/users/1')
        .send({
          name: 'Updated User',
          email: 'updated@example.com',
          age: 31,
        });
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.name).toEqual('Updated User');
    });
  });

  describe('DELETE /api/users/:id', () => {
    it('should delete a user', async () => {
      const res = await request(app).delete('/api/users/1');
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.message).toContain('deleted');
    });
  });
});