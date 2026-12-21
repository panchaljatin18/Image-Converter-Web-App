const User = require("../models/User");
const jwt = require("jsonwebtoken");
const mailService = require("../services/mailService");
const { JWT_SECRET, JWT_EXPIRES_IN, CORS_ORIGIN } = require("../config/env");

// Helper to sign JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN
  });
};

// Helper to sign password reset JWT token (15 mins duration)
const generateResetToken = (id) => {
  return jwt.sign({ id, type: "reset" }, JWT_SECRET, {
    expiresIn: "15m"
  });
};

const authController = {
  // POST /api/auth/register
  async register(req, res, next) {
    try {
      const { name, email, password } = req.body;

      if (
        typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof password !== "string" || password.length < 8
      ) {
        return res.status(400).json({
          success: false,
          message: "Valid name, email, and a password of at least 8 characters are required."
        });
      }

      const normalizedEmail = email.trim().toLowerCase();

      // Check if user already exists
      const existingUser = await User.findOne({ email: normalizedEmail });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "Email already registered."
        });
      }

      // Create new user
      await User.create({
        name: name.trim(),
        email: normalizedEmail,
        password
      });

      // Send welcome email alert
      await mailService.sendWelcomeEmail(normalizedEmail, name.trim());

      return res.status(201).json({
        success: true,
        message: "Account created successfully"
      });
    } catch (error) {
      next(error);
    }
  },

  // POST /api/auth/login
  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Please provide an email and password."
        });
      }

      // Find user and include password field
      const user = await User.findOne({ email }).select("+password");
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password."
        });
      }

      // Match password
      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password."
        });
      }

      // Generate token
      const token = generateToken(user._id);

      // Send login alert email
      await mailService.sendLoginAlertEmail(user.email, user.name);

      return res.status(200).json({
        success: true,
        token: token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email
        }
      });
    } catch (error) {
      next(error);
    }
  },

  // POST /api/auth/forgot-password
  async forgotPassword(req, res, next) {
    try {
      const { email } = req.body;

      if (typeof email !== "string" || !email.trim()) {
        return res.status(400).json({
          success: false,
          message: "Please enter your email address."
        });
      }

      const normalizedEmail = email.trim().toLowerCase();
      const user = await User.findOne({ email: normalizedEmail });

      if (user) {
        // Generate secure reset token and email it (never expose in HTTP response)
        const resetToken = generateResetToken(user._id);
        const primaryOrigin = CORS_ORIGIN.split(",")[0].trim() || "http://localhost:3000";
        const resetUrl = `${primaryOrigin}/reset-password?token=${resetToken}`;
        await mailService.sendPasswordResetEmail(user.email, user.name, resetUrl);
      }

      return res.status(200).json({
        success: true,
        message: "If an account exists with this email, a password reset link has been sent."
      });
    } catch (error) {
      next(error);
    }
  },

  // POST /api/auth/reset-password
  async resetPassword(req, res, next) {
    try {
      const { token, password } = req.body;

      if (!token || !password) {
        return res.status(400).json({
          success: false,
          message: "Reset token and new password are required."
        });
      }

      if (password.length < 8) {
        return res.status(400).json({
          success: false,
          message: "Password must be at least 8 characters long."
        });
      }

      // Verify reset token
      let decoded;
      try {
        decoded = jwt.verify(token, JWT_SECRET);
      } catch (err) {
        return res.status(400).json({
          success: false,
          message: "Reset token is invalid or has expired."
        });
      }

      if (decoded.type !== "reset") {
        return res.status(400).json({
          success: false,
          message: "Invalid token type."
        });
      }

      // Find user
      const user = await User.findById(decoded.id);
      if (!user) {
        return res.status(400).json({
          success: false,
          message: "User does not exist."
        });
      }

      // Update password
      user.password = password;
      await user.save();

      return res.status(200).json({
        success: true,
        message: "Password has been reset successfully."
      });
    } catch (error) {
      next(error);
    }
  },

  // GET /api/auth/me
  async getMe(req, res, next) {
    try {
      // User is already attached by protect middleware
      return res.status(200).json({
        success: true,
        user: {
          id: req.user._id,
          name: req.user.name,
          email: req.user.email,
          role: req.user.role,
          createdAt: req.user.createdAt
        }
      });
    } catch (error) {
      next(error);
    }
  },

  // POST /api/auth/google-login
  async googleLogin(req, res, next) {
    const logger = require("../utils/logger");
    try {
      const { idToken } = req.body;

      logger.info("[GOOGLE OAUTH]: Received Google login request on backend.");

      if (!idToken) {
        logger.warn("[GOOGLE OAUTH]: Missing Google ID token in request body.");
        return res.status(400).json({
          success: false,
          message: "Google ID token is required."
        });
      }

      const { OAuth2Client } = require("google-auth-library");
      const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

      let payload;
      try {
        logger.info("[GOOGLE OAUTH]: Verifying ID token with Google API...");
        const ticket = await client.verifyIdToken({
          idToken,
          audience: process.env.GOOGLE_CLIENT_ID
        });
        payload = ticket.getPayload();
        logger.info("[GOOGLE OAUTH]: Google ID token verified successfully.", { email: payload.email });
      } catch (err) {
        logger.error("[GOOGLE OAUTH]: Google token verification failed.", { error: err.message });
        return res.status(401).json({
          success: false,
          message: "Invalid Google ID token. Please make sure you are selecting a valid account."
        });
      }

      const { sub: googleId, email, email_verified: emailVerified, name, picture: avatar } = payload;

      if (!email || !emailVerified) {
        return res.status(401).json({
          success: false,
          message: "Google account email must be verified."
        });
      }

      logger.info("[GOOGLE OAUTH]: Searching MongoDB for user...", { email, googleId });
      let user = await User.findOne({ $or: [{ googleId }, { email }] });
      let isNewUser = false;

      if (user) {
        logger.info("[GOOGLE OAUTH]: User found in database.");
        let updated = false;
        if (!user.googleId) {
          user.googleId = googleId;
          updated = true;
          logger.info("[GOOGLE OAUTH]: Linking Google ID to existing email account.");
        }
        if (avatar && !user.avatar) {
          user.avatar = avatar;
          updated = true;
        }
        if (updated) {
          await user.save();
          logger.info("[GOOGLE OAUTH]: User record updated in MongoDB.");
        }
      } else {
        logger.info("[GOOGLE OAUTH]: User not found in database. Creating new user.");
        user = await User.create({
          name,
          email,
          googleId,
          avatar
        });
        logger.info("[GOOGLE OAUTH]: New user created successfully in MongoDB.");
        isNewUser = true;
      }

      // Send email notifications
      if (isNewUser) {
        await mailService.sendWelcomeEmail(user.email, user.name);
      } else {
        await mailService.sendLoginAlertEmail(user.email, user.name);
      }

      logger.info("[GOOGLE OAUTH]: Generating JWT token...");
      const token = generateToken(user._id);
      logger.info("[GOOGLE OAUTH]: JWT token generated successfully.");

      return res.status(200).json({
        success: true,
        token: token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar
        }
      });
    } catch (error) {
      logger.error("[GOOGLE OAUTH]: Unexpected server error in googleLogin.", { error: error.message, stack: error.stack });
      next(error);
    }
  }
};

module.exports = authController;
