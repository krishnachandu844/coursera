import express from "express";
import { courseSchema } from "../types/index.js";
import { prisma } from "../lib/db.js";
import { authMiddleWare } from "../middleware.js";
const router = express.Router();
// Adding a new Course
router.post("/addCourse", authMiddleWare, async (req, res) => {
    const result = courseSchema.safeParse(req.body);
    if (!result.success && !result.data) {
        console.log(result.error);
        return;
    }
    try {
        const { name, description, imagelink, price } = result.data;
        const newCourse = await prisma.course.create({
            data: {
                name,
                description,
                imagelink,
                price,
            },
        });
        if (!newCourse) {
            return res.status(400).json({ message: "Unable to create Course" });
        }
        return res.status(200).json({
            message: "Course Created Successfully",
        });
    }
    catch (error) {
        console.log(error);
    }
});
//Get Courses
router.get("/courses", async (req, res) => {
    try {
        const courses = await prisma.course.findMany({});
        if (!courses) {
            return res.status(401).json({ message: "Unable to get courses" });
        }
        return res.status(200).json({ courses });
    }
    catch (error) { }
});
router.get("/course/:courseId", async (req, res) => {
    const { courseId } = req.params;
});
router.put("/updateCourse/:courseId", async (req, res) => {
    const { courseId } = req.params;
});
router.delete("/deleteCourse/:courseId", async (req, res) => {
    const { courseId } = req.params;
});
//Purchasing Course
router.post("/purchase/:courseId", authMiddleWare, async (req, res) => {
    const { courseId } = req.params;
    const { userId } = req;
    if (!courseId || !userId) {
        return res.status(400).json({
            message: "CourseId or UserId missing",
        });
    }
    try {
        const existingPurchase = await prisma.purchase.findFirst({
            where: {
                courseId: courseId,
                userId,
            },
        });
        if (existingPurchase) {
            return res.status(400).json({
                message: "Course already purchased",
            });
        }
        const purchasedCourse = await prisma.purchase.create({
            data: {
                courseId: courseId,
                userId,
            },
        });
        return res.status(201).json({ message: "Purchased Course Successfully" });
    }
    catch (error) {
        console.log(error);
    }
});
// Purchased Courses
router.get("/purchases", authMiddleWare, async (req, res) => {
    try {
        const { userId } = req;
        if (!userId) {
            return;
        }
        const purchasedCourses = await prisma.purchase.findMany({
            where: {
                userId,
            },
            select: {
                course: true,
            },
        });
        res.json({
            courses: purchasedCourses.map((c) => c.course),
        });
    }
    catch (error) {
        console.log(error);
    }
});
export default router;
//# sourceMappingURL=courses.js.map