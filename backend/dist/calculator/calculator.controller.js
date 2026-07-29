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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CalculatorController = void 0;
const common_1 = require("@nestjs/common");
const calculator_service_1 = require("./calculator.service");
const calculate_split_dto_1 = require("./dto/calculate-split.dto");
const calculate_balances_dto_1 = require("./dto/calculate-balances.dto");
const swagger_1 = require("@nestjs/swagger");
let CalculatorController = class CalculatorController {
    calculatorService;
    constructor(calculatorService) {
        this.calculatorService = calculatorService;
    }
    calculateSplit(dto) {
        return this.calculatorService.calculateSplit(dto);
    }
    calculateBalances(dto) {
        return this.calculatorService.calculateBalances(dto);
    }
    simplifyDebts(balances) {
        return this.calculatorService.simplifyDebts(balances);
    }
};
exports.CalculatorController = CalculatorController;
__decorate([
    (0, common_1.Post)('split'),
    (0, swagger_1.ApiOperation)({ summary: 'Calculate expense split for members' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Returns a map of memberId to amount they owe.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [calculate_split_dto_1.CalculateSplitDto]),
    __metadata("design:returntype", void 0)
], CalculatorController.prototype, "calculateSplit", null);
__decorate([
    (0, common_1.Post)('balances'),
    (0, swagger_1.ApiOperation)({ summary: 'Calculate total balances for all members based on expenses' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Returns a map of memberId to their net balance (positive means they are owed, negative means they owe).' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [calculate_balances_dto_1.CalculateBalancesDto]),
    __metadata("design:returntype", void 0)
], CalculatorController.prototype, "calculateBalances", null);
__decorate([
    (0, common_1.Post)('simplify-debts'),
    (0, swagger_1.ApiOperation)({ summary: 'Calculate minimum transactions to settle all debts' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Returns a list of transactions to settle debts.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CalculatorController.prototype, "simplifyDebts", null);
exports.CalculatorController = CalculatorController = __decorate([
    (0, swagger_1.ApiTags)('Calculator'),
    (0, common_1.Controller)('calculator'),
    __metadata("design:paramtypes", [calculator_service_1.CalculatorService])
], CalculatorController);
//# sourceMappingURL=calculator.controller.js.map