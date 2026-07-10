const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');



async function authMiddleware(req, res, next){
    const token = req.cookies.token || req.headers['authorization']?.split(' ')[1];

    if(!token){
        return res.status(401).json({
            message: 'Authentication token is missing, please login to get access.',
            status: 'failed'
        });
    }

    try{

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await userModel.findById(decoded.userId);

        if (!user) {
            return res.status(401).json({
                message: 'Invalid or expired authentication token, please login again.',
                status: 'failed'
            });
        }

        req.user = user;

        next();

    }catch(err){

        return res.status(401).json({
            message: 'Invalid or expired authentication token, please login again.',
            status: 'failed'
        });
    }
}

async function authSystemUserMiddleware(req, res, next){
    const token = req.cookies.token || req.headers['authorization']?.split(' ')[1];

    if(!token){
        return res.status(401).json({
            message: 'Authentication token is missing, please login to get access.',
            status: 'failed'
        });
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await userModel.findById(decoded.userId).select('+systemUser');

        if(!user || !user.systemUser){
            return res.status(403).json({
                message: 'Access denied. You do not have permission to perform this action.',
                status: 'failed'
            });
        }

        req.user = user;
        
        next();

    }catch(err){
        return res.status(401).json({
            message: 'Invalid or expired authentication token, please login again.',
            status: 'failed'
        });
    }
}

module.exports = {
    authMiddleware,
    authSystemUserMiddleware
}