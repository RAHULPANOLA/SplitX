"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CalculateSplitDto = exports.SplitDetailDto = exports.SplitType = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
var SplitType;
(function (SplitType) {
    SplitType["EQUAL"] = "EQUAL";
    SplitType["EXACT"] = "EXACT";
    SplitType["PERCENTAGE"] = "PERCENTAGE";
    SplitType["SHARES"] = "SHARES";
})(SplitType || (exports.SplitType = SplitType = {}));
class SplitDetailDto {
    memberId;
    value;
}
exports.SplitDetailDto = SplitDetailDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Member ID' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SplitDetailDto.prototype, "memberId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Value for the split (amount, percentage, or shares depending on type)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], SplitDetailDto.prototype, "value", void 0);
class CalculateSplitDto {
    totalAmount;
    splitType;
    splits;
}
exports.CalculateSplitDto = CalculateSplitDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total amount of the expense' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CalculateSplitDto.prototype, "totalAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: SplitType, description: 'Type of split' }),
    (0, class_validator_1.IsEnum)(SplitType),
    __metadata("design:type", String)
], CalculateSplitDto.prototype, "splitType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [SplitDetailDto], description: 'List of members and their split values' }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => SplitDetailDto),
    __metadata("design:type", Array)
], CalculateSplitDto.prototype, "splits", void 0);
//# sourceMappingURL=calculate-split.dto.js.map