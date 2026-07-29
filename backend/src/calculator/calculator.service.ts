import { Injectable, BadRequestException } from '@nestjs/common';
import { CalculateSplitDto, SplitType } from './dto/calculate-split.dto';
import { CalculateBalancesDto } from './dto/calculate-balances.dto';

@Injectable()
export class CalculatorService {
  calculateSplit(dto: CalculateSplitDto) {
    const { totalAmount, splitType, splits } = dto;
    const memberShares: Record<string, number> = {};

    if (splits.length === 0) {
      throw new BadRequestException('Splits array cannot be empty');
    }

    switch (splitType) {
      case SplitType.EQUAL:
        const equalAmount = totalAmount / splits.length;
        splits.forEach((split) => {
          memberShares[split.memberId] = equalAmount;
        });
        break;

      case SplitType.EXACT:
        let exactTotal = 0;
        splits.forEach((split) => {
          if (split.value === undefined || split.value === null) {
            throw new BadRequestException(`Value missing for member ${split.memberId}`);
          }
          memberShares[split.memberId] = split.value;
          exactTotal += split.value;
        });
        // Allow a small floating point tolerance
        if (Math.abs(exactTotal - totalAmount) > 0.01) {
          throw new BadRequestException(`Exact amounts sum (${exactTotal}) must equal total amount (${totalAmount})`);
        }
        break;

      case SplitType.PERCENTAGE:
        let percentageTotal = 0;
        splits.forEach((split) => {
          if (split.value === undefined || split.value === null) {
            throw new BadRequestException(`Percentage missing for member ${split.memberId}`);
          }
          memberShares[split.memberId] = (totalAmount * split.value) / 100;
          percentageTotal += split.value;
        });
        if (Math.abs(percentageTotal - 100) > 0.01) {
          throw new BadRequestException(`Percentages sum (${percentageTotal}) must equal 100`);
        }
        break;

      case SplitType.SHARES:
        let totalShares = 0;
        splits.forEach((split) => {
          if (split.value === undefined || split.value === null) {
            throw new BadRequestException(`Shares missing for member ${split.memberId}`);
          }
          totalShares += split.value;
        });
        
        if (totalShares === 0) {
          throw new BadRequestException('Total shares must be greater than 0');
        }

        splits.forEach((split) => {
          memberShares[split.memberId] = (totalAmount * split.value!) / totalShares;
        });
        break;
        
      default:
        throw new BadRequestException('Invalid split type');
    }

    return memberShares;
  }

  calculateBalances(dto: CalculateBalancesDto) {
    const balances: Record<string, number> = {};

    dto.expenses.forEach((expense) => {
      // Add amount to the person who paid (they are owed this amount)
      balances[expense.paidBy] = (balances[expense.paidBy] || 0) + expense.amount;

      // Subtract amount from everyone who owes
      if (expense.splits) {
        for (const [memberId, amount] of Object.entries(expense.splits)) {
          balances[memberId] = (balances[memberId] || 0) - amount;
        }
      }
    });

    // Clean up tiny floating point differences
    for (const memberId in balances) {
      if (Math.abs(balances[memberId]) < 0.01) {
        balances[memberId] = 0;
      }
    }

    return balances;
  }

  simplifyDebts(balances: Record<string, number>) {
    const debtors = [];
    const creditors = [];

    for (const [memberId, balance] of Object.entries(balances)) {
      if (balance < 0) {
        debtors.push({ memberId, amount: -balance });
      } else if (balance > 0) {
        creditors.push({ memberId, amount: balance });
      }
    }

    debtors.sort((a, b) => b.amount - a.amount);
    creditors.sort((a, b) => b.amount - a.amount);

    const transactions = [];
    let i = 0; // debtors index
    let j = 0; // creditors index

    while (i < debtors.length && j < creditors.length) {
      const debtor = debtors[i];
      const creditor = creditors[j];
      
      // Amount to settle is the minimum of what debtor owes and creditor is owed
      const amount = Math.min(debtor.amount, creditor.amount);

      if (amount > 0) {
        transactions.push({
          from: debtor.memberId,
          to: creditor.memberId,
          amount: parseFloat(amount.toFixed(2)),
        });
      }

      debtor.amount -= amount;
      creditor.amount -= amount;

      if (Math.abs(debtor.amount) < 0.01) i++;
      if (Math.abs(creditor.amount) < 0.01) j++;
    }

    return transactions;
  }
}
