import { Controller, Get } from '@nestjs/common';

@Controller('api/v1/hello')
export class HelloController {
  @Get()
  getHello(): string {
    return 'hello world';
  }

  @Get('env-title')
  getEnvTitle(): string {
    return process.env.ENV_TITLE ?? 'ENV_TITLE is not set';
  }
}
