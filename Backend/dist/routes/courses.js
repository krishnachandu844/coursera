import express from "express";
import { courseSchema } from "../types/index.js";
import { prisma } from "../lib/db.js";
import { authMiddleWare } from "../middleware.js";
const router = express.Router();
// Adding a new Course
router.post("/addCourse", authMiddleWare, async (req, res) => {
    const result = courseSchema.safeParse(req.body);
    if (!result.success || !result.data) {
        console.log(result.error);
        return;
    }
    try {
        const { title, description, imagelink, price, category, rating } = result.data;
        const newCourse = await prisma.course.create({
            data: {
                title,
                description,
                imagelink,
                category,
                rating,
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
router.get("/courses", authMiddleWare, async (req, res) => {
    try {
        const courses = await prisma.course.findMany({});
        if (!courses) {
            return res.status(401).json({ message: "Unable to get courses" });
        }
        return res.status(200).json({ courses });
    }
    catch (error) { }
});
//Get Single Course
router.get("/course/:courseId", authMiddleWare, async (req, res) => {
    const { courseId } = req.params;
    if (!courseId) {
        return res.status(401).json({ message: "CourseId is not found" });
    }
    try {
        const course = await prisma.course.findUnique({
            where: {
                id: courseId,
            },
        });
        return res.status(200).json({ course });
    }
    catch (error) {
        console.log(error);
    }
});
//Updating Single Course
router.put("/updateCourse/:courseId", authMiddleWare, async (req, res) => {
    const { courseId } = req.params;
    const result = courseSchema.safeParse(req.body);
    if (!result.success || !result.data) {
        return res.status(401).json({ message: "Fields are Empty" });
    }
    if (!courseId) {
        return res.status(401).json({ message: "CourseId is not found" });
    }
    try {
        const { title, description, imagelink, price, category, rating } = result.data;
        const updatedCourse = await prisma.course.update({
            where: {
                id: courseId,
            },
            data: {
                title,
                description,
                imagelink,
                price,
                category,
                rating,
            },
        });
        return res
            .status(201)
            .json({ message: "Course Updated Successfully", updatedCourse });
    }
    catch (error) {
        console.log(error);
    }
});
//Deleting single Course
router.delete("/deleteCourse/:courseId", authMiddleWare, async (req, res) => {
    const { courseId } = req.params;
    if (!courseId) {
        return res.status(401).json({ message: "CourseId is not found" });
    }
    try {
        const deletedCourse = await prisma.course.delete({
            where: {
                id: courseId,
            },
        });
        return res
            .status(201)
            .json({ message: "Course deleted Successfully", deletedCourse });
    }
    catch (error) {
        console.log(error);
    }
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
        return res
            .status(201)
            .json({ message: "Purchased Course Successfully", purchasedCourse });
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
            return res.status(400).json({
                message: "CourseId or UserId missing",
            });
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