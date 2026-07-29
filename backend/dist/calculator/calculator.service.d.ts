import { CalculateSplitDto } from './dto/calculate-split.dto';
import { CalculateBalancesDto } from './dto/calculate-balances.dto';
export declare class CalculatorService {
    calculateSplit(dto: CalculateSplitDto): Record<string, number>;
    calculateBalances(dto: CalculateBalancesDto): Record<string, number>;
    simplifyDebts(balances: Record<string, number>): {
        from: string;
        to: string;
        amount: number;
    }[];
}
