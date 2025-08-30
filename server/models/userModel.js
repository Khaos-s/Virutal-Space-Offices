import jwt from "jsonwebtoken";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    // register 
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    contactNumber: {type: String, required: true, unique:true},
    password: {type: String, required: true},
    role: {type: String, enum: ['user', 'admin', 'OfficeOwner'], default: 'user'},


    // confirmation sending email otp
    verifyOtp: {type: String, default: ''},
    verifyOtpExpireAt: {type: Number, default: 0},
    isAccountVerified: {type: Boolean, default: false},
    resetOtp: {type: String, default: ''},
    resetOtpExpireAt: {type: Number, default: 0},
    lastOtpSentAt: {type: Number, default: 0},

})


const userModel = mongoose.models.User || mongoose.model('user', userSchema);
export default userModel;