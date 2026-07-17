import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateVehicleDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  brand!: string;

  @IsString()
  model!: string;

  @IsInt()
  @Min(2000)
  year!: number;

  @IsNumber()
  dailyRate!: number;

  @IsString()
  category!: string;

  @IsOptional()
  @IsString()
  city?: string;
}
