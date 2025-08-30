import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { PermissionsService } from './permissions.service';
import { JwtAuthGuard } from '../auth/guards/logged-in-guards';
import { BaseResponse } from 'src/common/interface/base-response';
import { Permission } from '@prisma/client';

@Controller('permissions')
@UseGuards(JwtAuthGuard)
export class PermissionsController {
    constructor(private readonly permissionsService: PermissionsService) {}

    @Get()
    async findAll(): Promise<BaseResponse<Permission[]>> {
        return {
            message: 'Permissions retrived successfully',
            data: await this.permissionsService.findAll(),
        };
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<BaseResponse<Permission>> {
        return {
            message: `Role with ID ${id} retrieved sucessfully`,
            data: await this.permissionsService.findOne(id),
        };
    }
}
