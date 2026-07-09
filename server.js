import express from "express";
import connectToDB from "./Database/db.js";
import "dotenv/config";
import userRouter from "./Routes/userRoutes.js";
const app = express();
const port = process.env.PORT || 4000;
connectToDB();
app.use(express.json());

app.use("/api/users", userRouter);
app.listen(port, () => {
  console.log(`Server is running  on port ${port}`);
});
