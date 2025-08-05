const express = require('express');
const jwt = require('jsonwebtoken');
const zod = require('zod');
const { User, Account } = require('../db');
const JWT_SECRET = require('../config');
const authMiddleware = require('../middlewares/authorization');

const router = express.Router();

const signupSchema = zod.object({
    firstName: zod.string(),
    lastName: zod.string(),
    username: zod.string().email(),
    password: zod.string().min(8),
})

router.post('/signup', async (req, res) => {
    const { success } = signupSchema.safeParse(req.body)
    if (!success) {
        return res.status(411).json({
            message: 'Incorrect inputs'
        })
    }
    const userExists = await User.findOne({
        username: req.body.username,
    })

    if (userExists) {
        return res.status(411).json({
            message: 'User already exists'
        })
    }
    try {
        const user = await User.create({
            username: req.body.username,
            password: req.body.password,
            firstName: req.body.firstName,
            lastName: req.body.lastName,
        })
        const userId = user._id;

        // Create an account for the new user
        await Account.create({
            userId,
            balance: 1 + Math.random() * 100000, // Randomly set the balace in the range [0, 100000]
        })

        const token = jwt.sign({
            userId,
        }, JWT_SECRET)

        res.json({
            message: 'User created successfully',
            token: token,
        })

    } catch (error) {
        return res.status(411).json({
            message: "Error in inputs / User already exists",
        })
    }
})

const signinSchema = zod.object({
    username: zod.string().email(),
    password: zod.string().min(8),
})

router.post('/signin', async (req, res) => {
    const { success } = signinSchema.safeParse(req.body)
    if (!success) {
        return res.status(411).json({
            message: 'Incorrect inputs'
        })
    }

    const user = await User.findOne({
        username: req.body.username,
    })
    
    if (!user) {
        return res.status(411).json({
            message: 'User does not exist'
        })
    }
    
    if (user.password !== req.body.password) {
        return res.status(411).json({
            message: 'Incorrect password'
        })
    }

    const token = jwt.sign({ 
        userId: user._id 
    }, JWT_SECRET)

    res.json({
        message: 'Signed in successfully',
        token,
    })
})

const updateBody = zod.object({
    password: zod.string().min(8).optional(),
    firstName: zod.string().optional(),
    lastName: zod.string().optional(),
})

router.put('/', authMiddleware, async (req, res) => {
    const { success } = updateBody.safeParse(req.body);
    if (!success) {
        return res.status(411).json({
            message: 'Error while updating information',
        })
    }

    // Create update object with only provided fields
    const updateFields = {};
    if (req.body.firstName !== undefined) updateFields.firstName = req.body.firstName;
    if (req.body.lastName !== undefined) updateFields.lastName = req.body.lastName;
    if (req.body.password !== undefined) updateFields.password = req.body.password;

    await User.updateOne({
        _id: req.userId,
    }, {
        $set: updateFields
    })

    res.json({
        message: "Updated detail(s) successfully.",
    })
})

router.get('/search-user', async (req, res) => {
    const filter = req.query.filter || '';
    const users = await User.find({
        $or: [{
            firstName: {
                '$regex': filter
            }
        }, {
            lastName: {
                '$regex': filter
            }
        }]
    })

    res.json({
        user: users.map(user => ({
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
            _id: user._id,
        }))
    })
})
module.exports = router;