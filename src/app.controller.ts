import { Controller, Get, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { JwtAuthGuard } from './modules/auth/guards/logged-in-guards';
import { PerimssionGuard } from './modules/auth/guards/permsission.guard';
import { RequireAnyPermissions } from './modules/auth/decorator/permission.decorator';

@Controller()
@UseGuards(JwtAuthGuard, PerimssionGuard)
export class AppController {
    constructor(private readonly appService: AppService) {}

    @Get()
    getHello(): string {
        return this.appService.getHello();
    }

    @Get('protected')
    @RequireAnyPermissions('shipments.create')
    getProtectResource(): string {
        return 'This is a protected resource';
    }
}
