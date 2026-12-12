import { Controller, Post, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('api/v1/checkout')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post('create')
  async createOrder(@Body() body: { variantId: string; quantity: number }) {
    return this.ordersService.createCheckout(body);
  }
}
