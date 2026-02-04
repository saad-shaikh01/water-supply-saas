import { NestFactory } from '@nestjs/core';
import { Module, Injectable, OnModuleInit } from '@nestjs/common';

@Injectable()
class WorkerService implements OnModuleInit {
  onModuleInit() {
    console.log('Worker initialized. Listening for jobs...');
  }
}

@Module({
  providers: [WorkerService],
})
class WorkerModule {}

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(WorkerModule);
  // Keep alive
  await new Promise(() => {}); 
}
bootstrap();
