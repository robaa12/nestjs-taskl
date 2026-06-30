import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  ForbiddenException,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { AuthUser } from './auth/user.decorator';
import type { JwtPayload } from './auth/user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('users/:userId/orders')
export class OrderController {
  constructor(private readonly ordersService: OrdersService) {}

  private enforceOwnership(jwtUserId: string, paramUserId: string) {
    if (jwtUserId !== paramUserId) {
      throw new ForbiddenException('You can only access your own orders');
    }
  }

  @Get()
  getAllOrders(@Param('userId') userId: string, @AuthUser() user: JwtPayload) {
    this.enforceOwnership(user.userId, userId);
    return this.ordersService.getAllOrders(userId);
  }

  @Get(':orderId')
  getOrderById(
    @Param('userId') userId: string,
    @Param('orderId') orderId: string,
    @AuthUser() user: JwtPayload,
  ) {
    this.enforceOwnership(user.userId, userId);
    return this.ordersService.getOrderById(userId, orderId);
  }

  @Post()
  createOrder(
    @Param('userId') userId: string,
    @Body() createOrderDto: CreateOrderDto,
    @AuthUser() user: JwtPayload,
  ) {
    this.enforceOwnership(user.userId, userId);
    return this.ordersService.createOrder(
      userId,
      createOrderDto.product,
      createOrderDto.quantity,
    );
  }

  @Patch(':orderId')
  updateOrder(
    @Param('userId') userId: string,
    @Param('orderId') orderId: string,
    @Body() updateOrderDto: UpdateOrderDto,
    @AuthUser() user: JwtPayload,
  ) {
    this.enforceOwnership(user.userId, userId);
    return this.ordersService.updateOrder(userId, orderId, updateOrderDto);
  }

  @Delete(':orderId')
  deleteOrder(
    @Param('userId') userId: string,
    @Param('orderId') orderId: string,
    @AuthUser() user: JwtPayload,
  ) {
    this.enforceOwnership(user.userId, userId);
    return this.ordersService.deleteOrder(userId, orderId);
  }
}
