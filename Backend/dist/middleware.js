import jwt from "jsonwebtoken";
export const authMiddleWare = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Authorization header missing" });
    }
    const token = authHeader.split(" ")[1];
    if (!token) {
        res.status(403).json({ message: "Token Not Found" });
        return;
    }
    try {
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error("JWT_SECRET not defined");
        }
        const decoded = jwt.verify(token, secret);
        req.userId = decoded.id;
        req.role = decoded.role;
        next();
    }
    catch (error) {
        console.error(error);
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};
//# sourceMappingURL=middleware.js.map