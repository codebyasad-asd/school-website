const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (id) => {
  if (!process.env.JWT_SECRET) {
    console.log("❌ ERROR: JWT_SECRET is missing in your .env file!");
  }
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: '30d'
  });
};

// Register user
exports.register = async (req, res) => {
  console.log("--- Registration Attempt Start ---");
  console.log("Data received from form:", req.body);

  try {
    const { username, password, role } = req.body;

    if (!username || !password) {
      console.log("❌ Error: Username or Password missing in request");
      return res.status(400).render('auth/register', {
        title: 'Register',
        error: 'Please provide both username and password'
      });
    }

    // Check if user already exists
    const userExists = await User.findOne({ username });
    if (userExists) {
      console.log("❌ Error: Username already exists in database");
      return res.status(400).render('auth/register', {
        title: 'Register',
        error: 'Username already exists'
      });
    }

    // Create user
    console.log("Step: Attempting to save user to MongoDB...");
    const user = await User.create({
      username,
      password,
      role: role || 'admin' // Default to admin for your first account
    });
    console.log("✅ Success: User saved to database!");

    // Generate token
    const token = generateToken(user._id);

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
    });

    console.log("Step: Redirecting to home page...");
    res.redirect('/');
  } catch (error) {
    console.log("--- ❌ THE REAL ERROR IS BELOW ---");
    console.error(error); // This prints the full error stack
    console.log("----------------------------------");
    
    res.status(500).render('auth/register', {
      title: 'Register',
      error: error.message // This will show the error on the website screen too
    });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    console.log('Login attempt for:', username);

    // Check if user exists
    const user = await User.findOne({ username });
    if (!user) {
      console.log('❌ Login Failed: User not found');
      return res.status(401).render('auth/login', {
        title: 'Login',
        error: 'Invalid credentials'
      });
    }

    // Check if password matches
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      console.log('❌ Login Failed: Password incorrect');
      return res.status(401).render('auth/login', {
        title: 'Login',
        error: 'Invalid credentials'
      });
    }

    console.log('✅ Login Success for:', username);

    // Generate token
    const token = generateToken(user._id);

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000 
    });

    // Redirect based on role
    if (user.role === 'admin') {
      res.redirect('/admin/dashboard');
    } else if (user.role === 'teacher') {
      res.redirect('/admin/results');
    } else {
      res.redirect('/student/profile');
    }
  } catch (error) {
    console.error('❌ Login Error:', error);
    res.status(500).render('auth/login', {
      title: 'Login',
      error: error.message
    });
  }
};

// Logout user
exports.logout = (req, res) => {
  res.cookie('token', 'none', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true
  });
  res.redirect('/auth/login');
};