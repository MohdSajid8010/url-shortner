import jwt from 'jsonwebtoken';

export function verifyJWT(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        // console.log('Authorization Header:', authHeader); // Debugging line to check the header
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Unauthorized: No token provided' });
        }

        const token = authHeader.split(' ')[1]; // Extract the token part after "Bearer "
        // console.log('Extracted Token:', token); // Debugging line to check the extracted token

        // 3. Verify the signature and expiration using your secret key
        const decodedPayload = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

        req.user = decodedPayload;

        // 5. Pass control to the next middleware or controller
        next();
    } catch (error) {
        return res.status(403).json({ message: 'Forbidden: Invalid or expired token' });
    }
}
