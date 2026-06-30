import { IsString, IsNumber, IsPositive } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  product: string;

  @IsNumber()
  @IsPositive()
  quantity: number;
}
