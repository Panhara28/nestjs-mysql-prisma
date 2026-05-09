import { Controller, Get } from '@nestjs/common';

@Controller('api/v1/hello')
export class HelloController {
  @Get()
  getHello(): string {
    return 'hello world';
  }
}
