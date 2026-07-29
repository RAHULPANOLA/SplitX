export declare enum SplitType {
    EQUAL = "EQUAL",
    EXACT = "EXACT",
    PERCENTAGE = "PERCENTAGE",
    SHARES = "SHARES"
}
export declare class SplitDetailDto {
    memberId: string;
    value?: number;
}
export declare class CalculateSplitDto {
    totalAmount: number;
    splitType: SplitType;
    splits: SplitDetailDto[];
}
