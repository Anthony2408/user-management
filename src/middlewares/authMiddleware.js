const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    let token 
    let authHeader = req.headers.Authorization || req.headers.authorization
    if(authHeader && authHeader.startsWith('Bearer')){
        token = authHeader.split(' ')[1]

        if(!token) {
            return res.status(401).json({ message: 'Unauthorized, no token provided' });
        }

        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decode; // Attach user info to request object
            console.log('User info:', req.user);
            next()
        } catch (error) {
            res.status(401).json({ message: 'Unauthorized, invalid token' });
        }
    }
    else{
        return res.status(401).json({ message: 'Unauthorized, no token provided' });
    }
}

module.exports = verifyToken 