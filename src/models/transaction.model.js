const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    
    fromAccount:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'account',
        required: [true, "Transaction must have a from account"],
        index: true
    },
    toAccount:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'account',
        required: [true, "Transaction must have a to account"],
        index: true
    },
    status:{
        type: String,
        enum: {
            values: ['PENDING', 'COMPLETED', 'FAILED', 'REVERSED'],
            message: "Transaction status must be either PENDING, COMPLETED, FAILED, or REVERSED"
        },
        default: 'PENDING'
    },
    amount:{
        type: Number,
        required: [true, "Transaction must have an amount"],
        min: [0.01, "Transaction amount cannot be negative"]
    },
    // to track the transactions --> generates in client side, backend isse generate ni karega, to avoid duplicate transactions in case of network issues or retries
    idempotencyKey:{
        type: String,
        required: [true, "Transaction must have an idempotency key"],
        unique: true
    }
},{
    timestamps: true
})

const transactionModel = mongoose.model('transaction', transactionSchema);

module.exports = transactionModel; 