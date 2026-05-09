const express = require('express');
const morgan = require('morgan');
const path = require('path');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const hpp = require('hpp');
const cookieParser = require('cookie-parser');

const productRouter = require('./routes/productRoutes');
const userRouter = require('./routes/userRoutes');
const AppError = require('./utils/appError');
const globalErrorHandler = require('./controllers/errorController');

const app = express();

// 1) GLOBAL SECURITY MIDDLEWARES
// Set security HTTP headers
app.use(helmet());

// Rate limiting (prevent brute force)
//const limiter = rateLimit({
  //max: 100,
  //windowMs: 60 * 60 * 1000, // 1 hour
  //message: 'Too many requests from this IP, please try again in an hour.'
//});
//app.use('/api', limiter);

// Body parser with size limit
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser()); // Parse cookies for JWT

// Uncaught exception test – uncomment this block
app.use((req, res, next) => {
  console.log(undefinedVariable); // ReferenceError – variable does not exist
  next();
});

// Data sanitization against NoSQL injection
app.use(mongoSanitize());

// Data sanitization against XSS
app.use(xss());

// Prevent parameter pollution
app.use(hpp({
  whitelist: ['price', 'category'] // allow duplicate sort/filter on these fields
}));

// 2) DEVELOPMENT LOGGING
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// 3) STATIC FILES
app.use(express.static(path.join(__dirname, 'public')));

// 4) ROUTES
app.use('/api/v1/products', productRouter);
app.use('/api/v1/users', userRouter);

// Serve the index.html for the root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// (Optional) Test uncaught exception – comment out for normal operation
// app.use((req, res, next) => {
//   console.log(undefinedVariable); // ReferenceError
//   next();
// });

// 5) HANDLE UNDEFINED ROUTES (404)
app.all('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// 6) GLOBAL ERROR HANDLER (must be last)
app.use(globalErrorHandler);

module.exports = app;