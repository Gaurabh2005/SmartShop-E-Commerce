import { Module } from '@nestjs/common';
import { CommissionService } from './commission.service';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';

@Module({
  controllers: [OrdersController],
  providers: [CommissionService, OrdersService],
  exports: [CommissionService, OrdersService],
})
export class OrdersModule {}
