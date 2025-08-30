import { SetMetadata } from '@nestjs/common';

export const PERMISSION_KEY = 'permissions';

export const RequirePermissions = (...permission: string[]) => {
    SetMetadata(PERMISSION_KEY, permission);
};

export const RequireAnyPermissions = (...permissions: string[]) => {
    SetMetadata(PERMISSION_KEY, { type: 'any', permissions });
};

export const RequireAllPermissions = (...permissions: string[]) => {
    SetMetadata(PERMISSION_KEY, { type: 'all', permissions });
};

