import express from "express";
import { prisma } from "../lib/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { signinSchema, signUpSchema } from "../types/index.js";
import { authMiddleWare } from "../middleware.js";
const router = express.Router();
//Signup Route
router.post("/signup", async (req, res) => {
    try {
        const result = signUpSchema.safeParse(req.body);
        if (!result.success && !result.data) {
            console.log(result.error);
            return res.status(401).json({
                message: "Invalid Credentials",
            });
        }
        const { username, password, email } = result.data;
        const user = await prisma.user.findFirst({
            where: {
                username,
            },
        });
        if (user) {
            return res.status(400).json({ message: "User already exists" });
        }
        const hashedPassword = bcrypt.hashSync(password, 10);
        const newUser = await prisma.user.create({
            data: {
                username,
                email,
                password: hashedPassword,
                role: "user",
            },
        });
        if (!newUser) {
            return res.status(401).json({
                message: "Error While Creating User",
            });
        }
        const token = jwt.sign({ id: newUser.id, role: "user" }, process.env.JWT_SECRET);
        return res.status(201).json({
            message: "Signup Successfully",
            token,
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
});
//Signin Route
router.post("/signin", async (req, res) => {
    try {
        const result = signinSchema.safeParse(req.body);
        if (!result.success && !result.data) {
            console.log(result.error);
            return res.status(401).json({
                message: "Invalid Credentials",
            });
        }
        const { username, password } = result.data;
        const user = await prisma.user.findFirst({
            where: {
                username,
            },
        });
        if (!user) {
            return res.status(400).json({ message: "User Doesn't Exist" });
        }
        const isPasswordCorrect = bcrypt.compareSync(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(401).json({ message: "Invalid Password" });
        }
        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET);
        return res.status(201).json({
            message: "Signin Successfully",
            token,
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
});
// Me Route
router.get("/me", authMiddleWare, async (req, res) => {
    const { userId } = req;
    try {
        const user = await prisma.user.findFirst({
            where: {
                id: userId,
            },
            select: { username: true, email: true, role: true },
        });
        if (!user) {
            return res.status(401).json({ message: "Unable to get User Details" });
        }
        res.status(200).json({ user });
        return;
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
});
// Get Users Detials
router.get("/users", authMiddleWare, async (req, res) => {
    const { userId } = req;
    try {
        const users = await prisma.user.findMany({
            where: {
                id: { not: userId },
            },
            select: { username: true, email: true },
        });
        if (!users) {
            return res.status(401).json({ message: "Unable to get Users" });
        }
        res.status(200).json({ users });
        return;
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
});
export default router;
//# sourceMappingURL=user.js.map