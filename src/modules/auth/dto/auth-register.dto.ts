import { z } from 'zod';
import authLoginSchema, { AuthLoginDto } from './auth-login.dto';

const authRegisterSchema = authLoginSchema.extend({
    name: z
        .string({
            required_error: 'Name is required',
            invalid_type_error: 'Name must be a string',
        })
        .min(1, 'Name is required'),
    phone_number: z
        .string({
            required_error: 'Phone Number is required',
            invalid_type_error: 'Phone Number must be a string',
        })
        .min(10, {
            message: 'Phone Number must be at least 10 characters long',
        }),
});

export class AuthRegisterDto extends AuthLoginDto {
    static schema: typeof authRegisterSchema = authRegisterSchema;

    constructor(
        public readonly name: string,
        email: string,
        password: string,
        public readonly phone_number: string,
    ) {
        super(email, password);
    }
}

export default authRegisterSchema;
