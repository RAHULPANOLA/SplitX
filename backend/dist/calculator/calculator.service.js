"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CalculatorService = void 0;
const common_1 = require("@nestjs/common");
const calculate_split_dto_1 = require("./dto/calculate-split.dto");
let CalculatorService = class CalculatorService {
    calculateSplit(dto) {
        const { totalAmount, splitType, splits } = dto;
        const memberShares = {};
        if (splits.length === 0) {
            throw new common_1.BadRequestException('Splits array cannot be empty');
        }
        switch (splitType) {
            case calculate_split_dto_1.SplitType.EQUAL:
                const equalAmount = totalAmount / splits.length;
                splits.forEach((split) => {
                    memberShares[split.memberId] = equalAmount;
                });
                break;
            case calculate_split_dto_1.SplitType.EXACT:
                let exactTotal = 0;
                splits.forEach((split) => {
                    if (split.value === undefined || split.value === null) {
                        throw new common_1.BadRequestException(`Value missing for member ${split.memberId}`);
                    }
                    memberShares[split.memberId] = split.value;
                    exactTotal += split.value;
                });
                if (Math.abs(exactTotal - totalAmount) > 0.01) {
                    throw new common_1.BadRequestException(`Exact amounts sum (${exactTotal}) must equal total amount (${totalAmount})`);
                }
                break;
            case calculate_split_dto_1.SplitType.PERCENTAGE:
                let percentageTotal = 0;
                splits.forEach((split) => {
                    if (split.value === undefined || split.value === null) {
                        throw new common_1.BadRequestException(`Percentage missing for member ${split.memberId}`);
                    }
                    memberShares[split.memberId] = (totalAmount * split.value) / 100;
                    percentageTotal += split.value;
                });
                if (Math.abs(percentageTotal - 100) > 0.01) {
                    throw new common_1.BadRequestException(`Percentages sum (${percentageTotal}) must equal 100`);
                }
                break;
            case calculate_split_dto_1.SplitType.SHARES:
                let totalShares = 0;
                splits.forEach((split) => {
                    if (split.value === undefined || split.value === null) {
                        throw new common_1.BadRequestException(`Shares missing for member ${split.memberId}`);
                    }
                    totalShares += split.value;
                });
                if (totalShares === 0) {
                    throw new common_1.BadRequestException('Total shares must be greater than 0');
                }
                splits.forEach((split) => {
                    memberShares[split.memberId] = (totalAmount * split.value) / totalShares;
                });
                break;
            default:
                throw new common_1.BadRequestException('Invalid split type');
        }
        return memberShares;
    }
    calculateBalances(dto) {
        const balances = {};
        dto.expenses.forEach((expense) => {
            balances[expense.paidBy] = (balances[expense.paidBy] || 0) + expense.amount;
            if (expense.splits) {
                for (const [memberId, amount] of Object.entries(expense.splits)) {
                    balances[memberId] = (balances[memberId] || 0) - amount;
                }
            }
        });
        for (const memberId in balances) {
            if (Math.abs(balances[memberId]) < 0.01) {
                balances[memberId] = 0;
            }
        }
        return balances;
    }
    simplifyDebts(balances) {
        const debtors = [];
        const creditors = [];
        for (const [memberId, balance] of Object.entries(balances)) {
            if (balance < 0) {
                debtors.push({ memberId, amount: -balance });
            }
            else if (balance > 0) {
                creditors.push({ memberId, amount: balance });
            }
        }
        debtors.sort((a, b) => b.amount - a.amount);
        creditors.sort((a, b) => b.amount - a.amount);
        const transactions = [];
        let i = 0;
        let j = 0;
        while (i < debtors.length && j < creditors.length) {
            const debtor = debtors[i];
            const creditor = creditors[j];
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
            if (Math.abs(debtor.amount) < 0.01)
                i++;
            if (Math.abs(creditor.amount) < 0.01)
                j++;
        }
        return transactions;
    }
};
exports.CalculatorService = CalculatorService;
exports.CalculatorService = CalculatorService = __decorate([
    (0, common_1.Injectable)()
], CalculatorService);
//# sourceMappingURL=calculator.service.js.map