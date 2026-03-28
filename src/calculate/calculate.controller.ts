import { Controller, Post, Body } from '@nestjs/common';
import { CalculateService } from './calculate.service';

@Controller('calculate')
export class CalculateController {

  constructor(private readonly calculateService: CalculateService) {}

  @Post()
  calculate(@Body() body: any) {
    return this.calculateService.calculate(body);
  }
}