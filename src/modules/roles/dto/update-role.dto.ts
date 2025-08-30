import { z } from 'zod';

const updateRoleSchema = z.object({
    permission_ids: z
        .array(
            z.string({
                required_error: 'Permission IDs are required',
            }),
        )
        .nonempty({
            message: 'At least one permission ID must be provided',
        }),
});

export class UpdateRoleDto {
    static schema: typeof updateRoleSchema = updateRoleSchema;

    constructor(public readonly permission_ids: string[]) {}
}
