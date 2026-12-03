import mongoose, {Schema, Document} from "mongoose";

export interface User extends Document{
    username: string;
    email: string;
    password: string;
    CreatedAt: Date;
}

const UserShema: Schema<User> = new Schema({
    username: {
        type: String,
        required: [true, "username is required"],
        trim: true,
        unique: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please use a valid email"]
    },
    password: {
        type: String,
        required: [true, "username is required"]
    },
    CreatedAt: {
        type: Date
    }

})

const UserModel = (mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>("User", UserShema)

export default UserModel