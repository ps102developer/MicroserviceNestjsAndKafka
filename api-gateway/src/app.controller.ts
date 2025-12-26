import { Controller, Get, Inject, OnModuleInit } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller()
export class AppController implements OnModuleInit {
  constructor(
    @Inject('USER_SERVICE') private readonly userService: ClientKafka,
    @Inject('ORDER_SERVICE') private readonly orderService: ClientKafka,
    @Inject('PAYMENT_SERVICE') private readonly paymentService: ClientKafka,
  ) {}

  async onModuleInit() {
    this.userService.subscribeToResponseOf('get_users');
    this.orderService.subscribeToResponseOf('get_orders');
    this.paymentService.subscribeToResponseOf('get_payments');

    await Promise.all([
      this.userService.connect(),
      this.orderService.connect(),
      this.paymentService.connect(),
    ]);
  }

  @Get('users')
  getUsers() {
    return firstValueFrom(this.userService.send('get_users', {}));
  }

  @Get('orders')
  getOrders() {
    return firstValueFrom(this.orderService.send('get_orders', {}));
  }

  @Get('payments')
  getPayments() {
    return firstValueFrom(this.paymentService.send('get_payments', {}));
  }
}

