import express from "express";
import cors from "cors";
import user from "./routes/user.js";
import courses from "./routes/courses.js";
import dotenv from "dotenv";
const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || "3000";
app.use("/api/v1", user);
app.use("/api/v1", courses);
app.listen(PORT, () => {
    console.log(`Server Started at ${PORT}`);
});
//# sourceMappingURL=index.js.map