import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

interface AuthResponseBody {
  user: {
    id: string;
    email: string;
    fullName: string;
    isActive: boolean;
    roles: string[];
  };
  token: string;
}

interface ProfileResponseBody {
  id: string;
  email: string;
  fullName: string;
  isActive: boolean;
  roles: string[];
}

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    process.env.JWT_SECRET ??= 'test-secret';
    process.env.JWT_EXPIRES_IN ??= '1h';

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('/auth/register (POST)', async () => {
    const response = await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        email: 'john@example.com',
        password: 'SecurePass123',
        fullName: 'John Doe',
      })
      .expect(201);

    const body = response.body as AuthResponseBody;

    expect(typeof body.user.id).toBe('string');
    expect(body.user.email).toBe('john@example.com');
    expect(body.user.fullName).toBe('John Doe');
    expect(body.user.isActive).toBe(true);
    expect(body.user.roles).toEqual(['user']);
    expect(typeof body.token).toBe('string');
    expect(body).not.toHaveProperty('user.password');
  });

  it('/auth/login (POST)', async () => {
    await request(app.getHttpServer()).post('/auth/register').send({
      email: 'jane@example.com',
      password: 'SecurePass123',
      fullName: 'Jane Doe',
    });

    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'jane@example.com',
        password: 'SecurePass123',
      })
      .expect(201);

    const body = response.body as AuthResponseBody;

    expect(typeof body.user.id).toBe('string');
    expect(body.user.email).toBe('jane@example.com');
    expect(body.user.fullName).toBe('Jane Doe');
    expect(body.user.isActive).toBe(true);
    expect(body.user.roles).toEqual(['user']);
    expect(typeof body.token).toBe('string');
    expect(body).not.toHaveProperty('user.password');
  });

  it('/auth/profile (GET)', async () => {
    const registerResponse = await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        email: 'profile@example.com',
        password: 'SecurePass123',
        fullName: 'Profile User',
      })
      .expect(201);
    const registerBody = registerResponse.body as AuthResponseBody;

    const response = await request(app.getHttpServer())
      .get('/auth/profile')
      .set('Authorization', `Bearer ${registerBody.token}`)
      .expect(200);

    const body = response.body as ProfileResponseBody;

    expect(typeof body.id).toBe('string');
    expect(body.email).toBe('profile@example.com');
    expect(body.fullName).toBe('Profile User');
    expect(body.isActive).toBe(true);
    expect(body.roles).toEqual(['user']);
    expect(body).not.toHaveProperty('password');
  });
});
