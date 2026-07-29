import { Controller, Post, Body } from '@nestjs/common';
import { CalculatorService } from './calculator.service';
import { CalculateSplitDto } from './dto/calculate-split.dto';
import { CalculateBalancesDto } from './dto/calculate-balances.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Calculator')
@Controller('calculator')
export class CalculatorController {
  constructor(private readonly calculatorService: CalculatorService) {}

  @Post('split')
  @ApiOperation({ summary: 'Calculate expense split for members' })
  @ApiResponse({ status: 200, description: 'Returns a map of memberId to amount they owe.' })
  calculateSplit(@Body() dto: CalculateSplitDto) {
    return this.calculatorService.calculateSplit(dto);
  }

  @Post('balances')
  @ApiOperation({ summary: 'Calculate total balances for all members based on expenses' })
  @ApiResponse({ status: 200, description: 'Returns a map of memberId to their net balance (positive means they are owed, negative means they owe).' })
  calculateBalances(@Body() dto: CalculateBalancesDto) {
    return this.calculatorService.calculateBalances(dto);
  }

  @Post('simplify-debts')
  @ApiOperation({ summary: 'Calculate minimum transactions to settle all debts' })
  @ApiResponse({ status: 200, description: 'Returns a list of transactions to settle debts.' })
  simplifyDebts(@Body() balances: Record<string, number>) {
    return this.calculatorService.simplifyDebts(balances);
  }
}
