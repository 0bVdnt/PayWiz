const express = require('express');
const jwt = require('jsonwebtoken');
const zod = require('zod');
const User = require('../db');
const JWT_SECRET = require('../config');

const router = express.Router();

const signupSchema = zod.object({
    fistName: zod.string(),
    lastName: zod.string(),
    username: zod.string().email(),
    password: zod.string().min(8),
})

router.post('/signup', async (req, res) => {
    const { success } = signupSchema.safeParse(req.body)
    if (!success) {
        res.status(411).json({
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

        const token = jwt.sign({
            userId,
        }, JWT_SECRET)

        res.json({
            message: 'User created successfully',
            token: token,
        })

    } catch (error) {
        res.status(411).json({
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
        res.status(411).json({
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

    const token = jwt.sign({ 
        userId: user._id 
    }, JWT_SECRET)

    res.json({
        message: 'Signed in successfully',
        token,
    })
})
module.exports = router;