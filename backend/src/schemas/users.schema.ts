import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema()
export class User {
    @Prop({ required: true, trim: true })
    fullName!: string

    @Prop({ unique: true, required: true, trim: true })
    email!: string
    
    @Prop({ unique: true, trim: true })
    username!: string

    @Prop({ default: "" })
    picture!: string

    @Prop({ required: true, minLength: 6, select: false })
    password!: string

    @Prop({ required: true, type: Boolean, default: false })
    isVerified!: boolean

    @Prop({ required: false, type: String })
    validationCode?: string

    @Prop({ required: false, type: Date })
    validationCodeExpiry?: Date

    @Prop({ required: false, type: String })
    resetCode?: string

    @Prop({ required: false, type: Date })
    resetCodeExpiry?: Date
}

export const UserSchema = SchemaFactory.createForClass(User);