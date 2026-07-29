export declare class ExpenseInputDto {
    id: string;
    paidBy: string;
    amount: number;
    splits?: Record<string, number>;
}
export declare class CalculateBalancesDto {
    expenses: ExpenseInputDto[];
}
