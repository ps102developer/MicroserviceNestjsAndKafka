import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppController } from './app.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'USER_SERVICE',
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'api-gateway-user',
            brokers: ['localhost:9092'],
          },
          consumer: {
            groupId: 'api-gateway-user-group',
          },
        },
      },
      {
        name: 'ORDER_SERVICE',
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'api-gateway-order',
            brokers: ['localhost:9092'],
          },
          consumer: {
            groupId: 'api-gateway-order-group',
          },
        },
      },
      {
        name: 'PAYMENT_SERVICE',
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'api-gateway-payment',
            brokers: ['localhost:9092'],
          },
          consumer: {
            groupId: 'api-gateway-payment-group',
          },
        },
      },
    ]),
  ],
  controllers: [AppController],
})
export class AppModule {}
