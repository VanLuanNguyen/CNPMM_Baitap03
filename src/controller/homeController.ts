import { Request, Response } from 'express';
import db from '../models/index';
import CRUDService from '../services/CRUDService';

// Hàm getHomePage
const getHomePage = async (req: Request, res: Response): Promise<void> => {
    try {
        const data = await db.User.findAll();
        console.log('.......................');
        console.log(data);
        console.log('.......................');
        res.render('homepage', {
            data: JSON.stringify(data)
        });
    } catch (e) {
        console.log(e);
        res.status(500).send('Internal Server Error');
    }
};

// Hàm getAbout
const getAboutPage = (req: Request, res: Response): void => {
    res.render('test/about.ejs');
};

// Hàm hiển thị trang CRUD
const getCRUD = (req: Request, res: Response): void => {
    res.render('crud.ejs');
};

// Hàm lấy toàn bộ người dùng và hiển thị ra view
const getFindAllCRUD = async (req: Request, res: Response): Promise<void> => {
    try {
        const data = await CRUDService.getAllUser();
        res.render('users/findAllUser.ejs', {
            datalist: data
        });
    } catch (e) {
        console.log(e);
        res.status(500).send('Internal Server Error');
    }
};

// Hàm xử lý tạo mới người dùng
const postCRUD = async (req: Request, res: Response): Promise<void> => {
    try {
        const message = await CRUDService.createNewUser(req.body);
        console.log(message);
        res.send('Post crud to server');
    } catch (e) {
        console.log(e);
        res.status(500).send('Internal Server Error');
    }
};

// Lấy dữ liệu để edit
const getEditCRUD = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.query.id as string;
        if (userId) {
            const userData = await CRUDService.getUserInfoById(userId);
            res.render("editUser.ejs", {
                user: userData
            });
        } else {
            res.send("không lấy được id");
        }
    } catch (e) {
        console.log(e);
        res.status(500).send('Internal Server Error');
    }
};

// Update dữ liệu
const putCRUD = async (req: Request, res: Response): Promise<void> => {
    try {
        const data = req.body;
        const allUsers = await CRUDService.updateUser(data);
        res.render("users/findAllUser.ejs", {
            datalist: allUsers
        });
    } catch (e) {
        console.log(e);
        res.status(500).send('Internal Server Error');
    }
};

const deleteCRUD = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.query.id as string;
        if (id) {
            await CRUDService.deleteUserById(id);
            res.send('Deleted!!!!!!!!!!!');
        } else {
            res.send('Not find user');
        }
    } catch (e) {
        console.log(e);
        res.status(500).send('Internal Server Error');
    }
};

// Export các hàm xử lý CRUD
export {
    getHomePage,
    getAboutPage,
    getCRUD,
    postCRUD,
    getFindAllCRUD,
    getEditCRUD,
    putCRUD,
    deleteCRUD
};
