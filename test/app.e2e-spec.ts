import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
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

  it('/api/v1/hello (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/v1/hello')
      .expect(200)
      .expect('hello world');
  });

  it('/api/v1/hello/env-title (GET)', () => {
    process.env.ENV_TITLE = 'Hello From Another Universe';

    return request(app.getHttpServer())
      .get('/api/v1/hello/env-title')
      .expect(200)
      .expect('Hello From Another Universe');
  });

  afterEach(async () => {
    delete process.env.ENV_TITLE;
    await app.close();
  });
});
