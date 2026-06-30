import { Injectable, OnModuleInit } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Injectable()
export class SeederService implements OnModuleInit {
  constructor(private readonly ordersService: OrdersService) {}

  async onModuleInit() {
    await this.seed();
  }

  async seed() {
    const existing = await this.ordersService.getAllOrders('user1');
    if (existing.length > 0) {
      return;
    }

    const users = ['user1', 'user2', 'user3'];

    const orderData = [
      { product: 'Laptop', quantity: 1, status: 'pending' },
      { product: 'Mouse', quantity: 2, status: 'shipped' },
      { product: 'Keyboard', quantity: 1, status: 'delivered' },
      { product: 'Monitor', quantity: 3, status: 'pending' },
      { product: 'Headphones', quantity: 5, status: 'shipped' },
      { product: 'USB Cable', quantity: 10, status: 'delivered' },
      { product: 'Webcam', quantity: 2, status: 'pending' },
      { product: 'SSD Drive', quantity: 1, status: 'shipped' },
    ];

    for (const userId of users) {
      for (const order of orderData) {
        const createdOrder = await this.ordersService.createOrder(
          userId,
          order.product,
          order.quantity,
        );
        if (order.status !== 'pending') {
          await this.ordersService.updateOrder(
            userId,
            String(createdOrder._id),
            {
              status: order.status,
            },
          );
        }
      }
    }

    console.log('Database seeded with sample orders');
  }
}
