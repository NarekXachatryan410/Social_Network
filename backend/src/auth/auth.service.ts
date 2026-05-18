import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { hash, compare } from 'bcrypt';
import { plainToInstance } from 'class-transformer';
import { User, UserDocument } from '../schemas/users.schema';
import { SignupDto } from './dto/signup.dto';
import { SigninDto } from './dto/signin.dto';
import { SignupResponseDto } from './dto/signup-response.dto';
import { env } from '@/config/env';
import jwt from 'jsonwebtoken';

export interface SigninResult {
  user: SignupResponseDto;
  token: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ) {}

  async signup(signupDto: SignupDto): Promise<SignupResponseDto> {
    const { fullName, username, email, password } = signupDto;

    const existingUser = await this.userModel.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      throw new ConflictException(
        'Email or username already exists',
      );
    }

    const hashedPassword = await hash(password, 10);

    const newUser = await this.userModel.create({
      fullName,
      username,
      email,
      password: hashedPassword,
    });

    return plainToInstance(SignupResponseDto, newUser.toObject(), {
      excludeExtraneousValues: false,
    });
  }

  async signin(signinDto: SigninDto): Promise<SigninResult> {
    const { email, password } = signinDto;

    const found = await this.userModel.findOne({ email }).select('+password');

    if (!found) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isPasswordValid = await compare(password, found.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const user = found.toObject();
    const token = jwt.sign({
      _id: user._id,
      fullName: user.fullName,
      username: user.username,
      email: user.email,
      picture: user.picture,
    }, env.JWT_SECRET, { expiresIn: '2h' });

    return {
      user: plainToInstance(SignupResponseDto, user, {
        excludeExtraneousValues: false,
      }),
      token,
    };
  }

}
