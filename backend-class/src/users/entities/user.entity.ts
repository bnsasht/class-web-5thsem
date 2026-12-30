import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

// A User as it comes from MongoDB, with _id, save() and so on.
export type UserDocument = HydratedDocument<User>;

@Schema({
  timestamps: true, // adds createdAt and updatedAt
  collection: 'users',
  toJSON: {
    // NEW. Runs each time a user is turned into JSON for an answer.
    // The password hash is removed here, once, for every route.
    transform: (_doc, ret: Record<string, unknown>) => {
      delete ret.password;
      return ret;
    },
  },
})
export class User {
  @Prop({ required: true, trim: true })
  name: string;

  // unique makes an index in MongoDB. It refuses a second user with this email.
  @Prop({ required: true, unique: true, trim: true, lowercase: true })
  email: string;

  @Prop({ required: true, unique: true, trim: true })
  username: string;

  // Holds the bcrypt hash, never the real password.
  // select: false leaves it out of every find().
  @Prop({ required: true, select: false })
  password: string;

  @Prop({ required: true, trim: true })
  phoneNumber: string;

  @Prop({ default: 'default-profile.png', trim: true })
  profilePicture: string;

  // CHANGED. Nobody chooses a role at register, so the schema gives one.
  @Prop({ default: 'user', enum: ['user', 'admin'] })
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);