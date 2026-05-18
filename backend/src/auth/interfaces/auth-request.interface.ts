import { Request } from 'express';

export interface JwtUserPayload {
  _id: string;
  fullName: string;
  username: string;
  email: string;
  picture: string;
  iat?: number;
  exp?: number;
}

export interface AuthRequest extends Request {
  user?: JwtUserPayload;
}
