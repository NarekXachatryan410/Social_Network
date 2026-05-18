import { 
  Body, 
  Controller, 
  Get,
  HttpCode, 
  HttpStatus, 
  Post, 
  Req,
  Res, 
} from '@nestjs/common';
import { type Response } from 'express';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { SigninDto } from './dto/signin.dto';
import { SignupResponseDto } from './dto/signup-response.dto';
import { Public } from './decorators/public.decorator';
import { type AuthRequest } from './interfaces/auth-request.interface';
import { AuthGuard } from './guards/auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  async signup(@Body() signupDto: SignupDto): Promise<SignupResponseDto> {
    return this.authService.signup(signupDto);
  }

  @Public()
  @Post('signin')
  @HttpCode(HttpStatus.OK)
  async signin(
    @Body() signinDto: SigninDto,
    @Res({ passthrough: true }) response: Response,
  ): Promise<SignupResponseDto> {
    const { user, token } = await this.authService.signin(signinDto);

    response.cookie('token', token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 2 * 60 * 60 * 1000,
    });

    return user;
  }

  @Get('verify')
  @HttpCode(HttpStatus.OK)
  verify(@Req() request: AuthRequest) {
    return request.user;
  }

}
