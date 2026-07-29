import { IsArray, ValidateNested, IsString, IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class ExpenseInputDto {
  @ApiProperty()
  @IsString()
  id: string;

  @ApiProperty()
  @IsString()
  paidBy: string;

  @ApiProperty()
  @IsNumber()
  amount: number;

  @ApiProperty({ description: 'A record of memberId to amount they owe for this expense' })
  @IsOptional()
  splits?: Record<string, number>;
}

export class CalculateBalancesDto {
  @ApiProperty({ type: [ExpenseInputDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ExpenseInputDto)
  expenses: ExpenseInputDto[];
}
