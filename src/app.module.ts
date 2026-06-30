import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OrderController } from './orders.controller';
import { OrdersService } from './orders.service';
import { SeederService } from './seeder.service';
import { Order, OrderSchema } from './orders/order.schema';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGODB_URI!),
    MongooseModule.forFeature([{ name: Order.name, schema: OrderSchema }]),
    UsersModule,
    AuthModule,
  ],
  controllers: [AppController, OrderController],
  providers: [AppService, OrdersService, SeederService],
})
export class AppModule {}
