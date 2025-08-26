import express, { Application, Request, Response, Router } from "express";
import * as homeController from "../controller/homeController";

const router: Router = express.Router();

const initWebRoutes = (app: Application): Application => {
    // Cách 1: Route trực tiếp
    router.get('/', (req: Request, res: Response) => {
        return res.send('Nguyễn Văn Luân');
    });

    // Cách 2: Gọi hàm trong controller
    router.get('/home', homeController.getHomePage);       // Trang chủ
    router.get('/about', homeController.getAboutPage);     // Trang About
    router.get('/crud', homeController.getCRUD);           // GET CRUD
    router.post('/post-crud', homeController.postCRUD);    // POST CRUD
    router.get('/get-crud', homeController.getFindAllCRUD);// GET FindAll
    router.get('/edit-crud', homeController.getEditCRUD);  // GET Edit CRUD
    router.post('/put-crud', homeController.putCRUD);      // PUT CRUD
    router.get('/delete-crud', homeController.deleteCRUD); // DELETE CRUD

    return app.use("/", router); // Gắn router vào app
};

export default initWebRoutes;
