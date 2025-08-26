import express, { Application } from "express";
import bodyParser from "body-parser";
import viewEngine from "./config/viewEngine";
import initWebRoutes from "./routes/web";
import connectDB from "./config/configdb";
import dotenv from "dotenv";

// Load biến môi trường từ file .env
dotenv.config();

const app: Application = express();

// Config app
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Cấu hình view engine cho app
viewEngine(app);

// Cấu hình route web
initWebRoutes(app);

// Kết nối database
connectDB();

// Lấy PORT từ .env, nếu không có thì mặc định 6969
const port: number = parseInt(process.env.PORT as string) || 6969;

// Chạy server
app.listen(port, () => {
  console.log(`Backend Nodejs is running on the port: ${port}`);
});
