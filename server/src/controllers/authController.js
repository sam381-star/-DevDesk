const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });
};

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role
});

const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return next(new AppError('Email is already registered.', 409));
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password
    });

    return res.status(201).json({
      success: true,
      message: 'Registration successful.',
      token: generateToken(user._id),
      user: formatUser(user)
    });
  } catch (error) {
    return next(error);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return next(new AppError('Invalid email or password.', 401));
    }

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      token: generateToken(user._id),
      user: formatUser(user)
    });
  } catch (error) {
    return next(error);
  }
};

const getMe = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'User authenticated successfully.',
    user: req.user
  });
};

module.exports = {
  registerUser,
  loginUser,
  getMe
};
