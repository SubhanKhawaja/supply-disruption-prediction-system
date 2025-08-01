const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const Admin = require('../models/Admin');

// Ensure dotenv is loaded
require('dotenv').config();

// Fallback values for development
const clientID = process.env.GOOGLE_CLIENT_ID || '994597394089-ejqlujscc4crhedvc3l5jla0v619pmlp.apps.googleusercontent.com';
const clientSecret = process.env.GOOGLE_CLIENT_SECRET || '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';

passport.use(new GoogleStrategy({
  clientID: clientID,
  clientSecret: clientSecret,
  callbackURL: "/auth/google/callback"
}, async (accessToken, refreshToken, profile, done) => {
  try {
    // Check if admin already exists with this Google ID
    let admin = await Admin.findOne({ googleId: profile.id });
    
    if (admin) {
      return done(null, admin);
    }
    
    // Check if admin exists with this email
    admin = await Admin.findOne({ email: profile.emails[0].value });
    
    if (admin) {
      // Link Google account to existing admin
      admin.googleId = profile.id;
      admin.avatar = profile.photos[0].value;
      await admin.save();
      return done(null, admin);
    }
    
    // Create new admin account
    admin = new Admin({
      googleId: profile.id,
      username: profile.emails[0].value,
      email: profile.emails[0].value,
      name: profile.displayName,
      avatar: profile.photos[0].value
    });
    
    await admin.save();
    return done(null, admin);
  } catch (error) {
    return done(error, null);
  }
}));

passport.serializeUser((user, done) => {
  done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await Admin.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

module.exports = passport;
