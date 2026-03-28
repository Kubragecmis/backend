import { Injectable } from '@nestjs/common';

@Injectable()
export class CalculateService {

  calculate(data: any) {
    const { price, customers, cost } = data;

    const monthlyRevenue = price * customers;
    const monthlyCost = cost * customers;
    const profit = monthlyRevenue - monthlyCost;
    const yearlyRevenue = monthlyRevenue * 12;

    return {
      monthlyRevenue,
      yearlyRevenue,
      profit
    };
  }
}