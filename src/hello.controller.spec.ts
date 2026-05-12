import { Test, TestingModule } from '@nestjs/testing';
import { HelloController } from './hello.controller';

describe('HelloController', () => {
  let helloController: HelloController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [HelloController],
    }).compile();

    helloController = app.get<HelloController>(HelloController);
  });

  describe('getHello', () => {
    it('should return "hello world"', () => {
      expect(helloController.getHello()).toBe('hello world');
    });
  });

  describe('getEnvTitle', () => {
    const originalEnvTitle = process.env.ENV_TITLE;

    afterEach(() => {
      process.env.ENV_TITLE = originalEnvTitle;
    });

    it('should return ENV_TITLE when set', () => {
      process.env.ENV_TITLE = 'Hello From Another Universe';

      expect(helloController.getEnvTitle()).toBe(
        'Hello From Another Universe',
      );
    });

    it('should return fallback when ENV_TITLE is missing', () => {
      delete process.env.ENV_TITLE;

      expect(helloController.getEnvTitle()).toBe('ENV_TITLE is not set');
    });
  });
});
