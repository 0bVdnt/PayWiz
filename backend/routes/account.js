const express = require('express');
const authMiddleware = require('../middlewares/authorization');
const { Account } = require('../db');

const router = express.router();

router.get('/balance', authMiddleware, async (req, res) => {
    const account = await Account.findOne({
        userId: req.userId,
    })
    res.json({
        balance: account.balance * 0.0001,
    })
})

// The operation of money transfer must be atomic i.e. either the complete transaction occurs or there is a complete rollback if something fails
router.post('/transfer', authMiddleware, async (req, res) => {
    const session = await mongoose.startSession();

    session.startTransaction();
    const { amount, to } = req.body;
    
    // Find the accounts in the transaction
    const fromAccount = await Account.findOne({ userId: req.userId }).session(session);

    if (!fromAccount || fromAccount.balance < amount * 10000) {
        await session.abortTransaction();
        return res.status(400).json({
            message: 'Insufficient balance.',
        })
    }

    const toAccount = await Account.findOne({ userId: to }).session(session);

    if (!toAccount) {
        await session.abortTransaction();
        return res.status(400).json({
            message: 'Invalid Account.',
        })
    }

    await Account.updateOne({ userId: req.userId }, { $inc: { balance: (-amount) * 10000}}).session(session);
    await Account.updateOne({ userId: req.userId }, { $inc: { balance: + amount * 10000}}).session(session);

    // Commit the transaction
    await session.commitTransaction();
    res.json({
        message: 'Transfer Successful.',
    })
})

module.exports = router;