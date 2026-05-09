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
});
