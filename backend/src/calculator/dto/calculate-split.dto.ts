import { IsEnum, IsNumber, IsString, IsArray, ValidateNested, IsOptional, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum SplitType {
  EQUAL = 'EQUAL',
  EXACT = 'EXACT',
  PERCENTAGE = 'PERCENTAGE',
  SHARES = 'SHARES',
}

export class SplitDetailDto {
  @ApiProperty({ description: 'Member ID' })
  @IsString()
  memberId: string;

  @ApiPropertyOptional({ description: 'Value for the split (amount, percentage, or shares depending on type)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  value?: number;
}

export class CalculateSplitDto {
  @ApiProperty({ description: 'Total amount of the expense' })
  @IsNumber()
  @Min(0)
  totalAmount: number;

  @ApiProperty({ enum: SplitType, description: 'Type of split' })
  @IsEnum(SplitType)
  splitType: SplitType;

  @ApiProperty({ type: [SplitDetailDto], description: 'List of members and their split values' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SplitDetailDto)
  splits: SplitDetailDto[];
}
