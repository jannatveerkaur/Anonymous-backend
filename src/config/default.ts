export default {
  mongoURI: process.env.MONGO_URI || 'mongodb://localhost:27017/anonymous_feedback',
  jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret',
  port: process.env.PORT || 5000,
};