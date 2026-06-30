import {
  IsString,
  IsNumber,
  IsPositive,
  IsOptional,
  IsIn,
} from 'class-validator';

export class UpdateOrderDto {
  @IsOptional()
  @IsString()
  product?: string;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  quantity?: number;

  @IsOptional()
  @IsString()
  @IsIn(['pending', 'shipped', 'delivered', 'cancelled'])
  status?: string;
}
