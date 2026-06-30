import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './orders/order.schema';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
  ) {}

  async getAllOrders(userId: string): Promise<OrderDocument[]> {
    return this.orderModel.find({ userId }).exec();
  }

  async getOrderById(userId: string, orderId: string): Promise<OrderDocument> {
    const order = await this.orderModel
      .findOne({ _id: orderId, userId })
      .exec();
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  async createOrder(
    userId: string,
    product: string,
    quantity: number,
  ): Promise<OrderDocument> {
    const order = new this.orderModel({ userId, product, quantity });
    return order.save();
  }

  async updateOrder(
    userId: string,
    orderId: string,
    updates: Partial<Pick<Order, 'product' | 'quantity' | 'status'>>,
  ): Promise<OrderDocument> {
    const order = await this.orderModel
      .findOneAndUpdate({ _id: orderId, userId }, updates, { new: true })
      .exec();
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  async deleteOrder(userId: string, orderId: string): Promise<void> {
    const result = await this.orderModel
      .deleteOne({ _id: orderId, userId })
      .exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException('Order not found');
    }
  }
}
