const JWT_SECRET = require('../config');
const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    const authoHeader = req.headers.authorization;

    if (!authoHeader || !authoHeader.startsWith('Bearer ')) {
        return res.status(403).json({
            message: 'Authentication failed.',
        })
    }

    const token = authoHeader.split(' ')[1];
    try {
        const decodedMessage = jwt.verify(token, JWT_SECRET);
        if (!decodedMessage.userId)
            return res.status(403).json({
                message: 'Authentication failed.',
            })

        req.userId = decodedMessage.userId;
        next();
    } catch(err) {
        return res.status(403).json({
            message: 'Authentication failed.',
        })
    }
};

module.exports = authMiddleware;