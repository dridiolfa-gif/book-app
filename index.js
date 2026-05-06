import express from "express";
import userRouter from "./routes/userRoutes.js";

const app = express();
app.use(express.json());

app.use("/api/v1/users", userRouter);
app.use("/api/v1/products");
app.listen(3000, () => console.log("server running  on port:3000"));
