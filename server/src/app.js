import express from "express";
import cors from "cors";
import notFoundMiddleware from "./shared/middlewares/notFoundMiddleware.js";
import errorMiddleware from "./shared/middlewares/errorMiddleware.js";
import morgan from "morgan";
import messageRouters from './modules/message/message.route.js'
const app = express();
// ===== Middlewares =====
app.use(cors());
app.use(express.json());
app.use(morgan("dev"))
//  testing routte

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API is running 🚀",
  });
});
app.use("/api/message",messageRouters)
// 404 middelware
app.use(notFoundMiddleware);
// errror middelware
app.use(errorMiddleware);

export default app;
