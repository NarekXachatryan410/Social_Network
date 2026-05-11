import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { hash } from 'bcrypt';

import { User, UserDocument } from '../schemas/users.schema';
import { SignupDto } from './dto/signup.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ) {}

  async signup(signupDto: SignupDto) {
    const { fullName, username, email, password } = signupDto;

    const existingUser = await this.userModel.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      throw new BadRequestException(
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

    return {
      message: 'User created successfully',
      user: newUser,
    };
  }
}