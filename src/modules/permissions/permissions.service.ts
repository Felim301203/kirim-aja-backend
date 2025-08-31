import { Injectable, NotFoundException } from '@nestjs/common';
import { Permission } from '@prisma/client';
import { PrismaService } from 'src/common/prisma/prisma.service';

@Injectable()
export class PermissionsService {
    constructor(private prismaService: PrismaService) {}
    async findAll(): Promise<Permission[]> {
        return await this.prismaService.permission.findMany();
    }

    async findOne(id: string): Promise<Permission> {
        const permission = await this.prismaService.permission.findUnique({
            where: { id },
        });

        if (!permission) {
            throw new NotFoundException(`Permission with ID ${id} not found`);
        }

        return permission;
    }

    async getUserPermissions(userId: string): Promise<string[]> {
        const user = await this.prismaService.user.findUnique({
            where: { id: userId },
            include: {
                role: {
                    include: {
                        rolePermissions: {
                            include: {
                                permission: true,
                            },
                        },
                    },
                },
            },
        });

        if (!user) {
            return [];
        }

        return (
            user.role.rolePermissions.map(
                (rolePermission) => rolePermission.permission.key,
            ) || []
        );
    }

    async userHasAnyPermissions(
        userId: string,
        permissions: string[],
    ): Promise<boolean> {
        const userPermissions = await this.getUserPermissions(userId);
        return permissions.some((permission) =>
            userPermissions.includes(permission),
        );
    }

    async userHasAllpermissions(
        userId: string,
        permissions: string[],
    ): Promise<boolean> {
        const userPermissions = await this.getUserPermissions(userId);
        return userPermissions.every((permission) =>
            permissions.includes(permission),
        );
    }
}
