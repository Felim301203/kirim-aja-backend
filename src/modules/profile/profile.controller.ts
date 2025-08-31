import {
    Body,
    Controller,
    Get,
    Patch,
    Req,
    UploadedFile,
    UseGuards,
    UseInterceptors,
} from '@nestjs/common';
import { ProfileService } from './profile.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { JwtAuthGuard } from '../auth/guards/logged-in-guards';
import { BaseResponse } from 'src/common/interface/base-response';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProfileResponse } from './response/profile.response';

@Controller('profile')
@UseGuards(JwtAuthGuard)
export class ProfileController {
    constructor(private readonly profileService: ProfileService) {}

    @Patch()
    @UseInterceptors(
        FileInterceptor('avatar', {
            storage: diskStorage({
                destination: './public/uploads/photos',
                filename: (req, file, cb) => {
                    const uniqueSuffix =
                        Date.now() + '_' + Math.round(Math.random() * 1e9);
                    cb(
                        null,
                        uniqueSuffix + extname(file.originalname as string),
                    );
                },
            }),
            fileFilter: (req, file, cb) => {
                const regex = /\.(jpg|jpeg|png|gif|avif)$/i;
                if (!file.originalname.match(regex)) {
                    return cb(
                        new Error('Only image files are allowed!'),
                        false,
                    );
                }
                cb(null, true);
            },
        }),
    )
    async  update(
        @Req() req: Request & { user?: any },
        @Body() updateProfileDto: UpdateProfileDto,
        @UploadedFile() avatar: Express.Multer.File | null,
    ): Promise<BaseResponse<ProfileResponse>> {
        return {
            message: 'Profile updated successfully',
            data: await this.profileService.update(
                req.user.id as string,
                updateProfileDto,
                avatar ? (avatar.filename as string) : null,
            )
        }
    }

    @Get()
    async findOne(
        @Req() req: Request & { user?: any },
    ): Promise<BaseResponse<UpdateProfileDto>> {
        return {
            message: 'Profile retrieved successfully',
            data: await this.profileService.findOne(req.user.id as string),
        };
    }
}
