import { Module } from '@nestjs/common';
import { TailorsRepository } from './tailors.repository';
import { TailorsController } from './tailors.controller';

@Module({
  controllers: [TailorsController],
  providers: [TailorsRepository],
  exports: [TailorsRepository],
})
export class TailorsModule {}
