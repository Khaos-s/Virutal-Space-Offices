import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userModel from '../../models/userModel.js';

const isProd = process.env.NODE_ENV === "production";
const cookieOptions = {
  httpOnly: true,
  secure: isProd,                      // true only on HTTPS in prod
  sameSite: isProd ? "none" : "lax",   // ✅ use lax in dev, none in prod
  path: "/",                           // important for clearCookie()
  maxAge: 7 * 24 * 60 * 60 * 1000,     // 7 days
};


// REGISTER CONTROLLER
export const registerController = async (req, res) => {
  const { firstName, lastName, email, contactNumber, password, role, secretCode } = req.body;

  if (!firstName || !lastName || !email || !contactNumber || !password) {
    return res.status(400).json({ success: false, message: 'Missing details' });
  }

  try {
    // check if user already exists
    const existingUser = await userModel.findOne({ email });
    res.cookie("token", token, cookieOptions);



    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: 'Email is already used.' });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // default role
    let finalRole = 'user';

    // If someone tries to register as admin
    if (role === 'admin') {
      if (secretCode === process.env.ADMIN_SECRET_CODE) {
        finalRole = 'admin';
      } else {
        return res.status(403).json({ success: false, message: 'Invalid secret code for admin registration' });
      }
    }

    // If someone tries to register as OfficeOwner
    if (role === 'OfficeOwner') {
      if (secretCode === process.env.OFFICE_OWNER_SECRET_CODE) {
        finalRole = 'OfficeOwner';
      } else {
        return res.status(403).json({ success: false, message: 'Invalid secret code for OfficeOwner registration' });
      }
    }

    // create new user
    const user = new userModel({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      contactNumber,
      role: finalRole,
    });

    await user.save();

    // create JWT
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    // set cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.json({
      success: true,
      message: `${user.role} account created successfully`,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


// LOGIN CONTROLLER
export const loginController = async (req, res) => {
  const { email, password } = req.body;


  if (!email || !password) {
    return res
      .status(400)
      .json({ success: false, message: 'Email and password are required' });
  }

  try {
    // check if user exists
    const user = await userModel.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: 'Email not found' });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: 'Incorrect email or password' });
    }

    // create JWT
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // set cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        contactNumber: user.contactNumber,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


export const logoutController = async (req, res) => {
  try {
    res.clearCookie("token", { ...cookieOptions, maxAge: undefined });
    return res.json({ success: true, message: "Logged Out" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
