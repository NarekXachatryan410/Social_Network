import { Exclude } from 'class-transformer';

export class SignupResponseDto {
  _id!: string;
  fullName!: string;
  username!: string;
  email!: string;
  picture!: string;
  isVerified!: boolean;

  @Exclude()
  password!: string;
}
