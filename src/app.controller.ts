// src/app.controller.ts

import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Default') // Bu controller-dəki bütün endpointləri 'Default' başlığı altında qruplaşdırır
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Get Hello World' }) // Bu endpointin nə işə yaradığını qısaca izah edir
  @ApiResponse({ status: 200, description: 'Returns a hello world message.'}) // Uğurlu cavabın təsviri
  @ApiResponse({ status: 403, description: 'Forbidden.'}) // Mümkün xəta cavabının təsviri
  getHello(): string {
    return this.appService.getHello();
  }
}