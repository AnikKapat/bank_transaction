const express = require('express');
const cookieParser = require('cookie-parser');


const app = express();

app.use(express.json());
app.use(cookieParser());


// Routes required
const authRouter = require('./routes/auth.routes');
const accountRouter = require('./routes/accounts.routes');
const transactionRouter = require('./routes/transactions.routes');

// use Routes
app.use('/api/auth', authRouter);
app.use('/api/accounts', accountRouter);
app.use('/api/transactions', transactionRouter);

app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

module.exports = app;
