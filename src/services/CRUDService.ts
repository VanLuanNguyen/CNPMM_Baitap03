import bcrypt from 'bcryptjs';
import db from '../models/index';

const salt = bcrypt.genSaltSync(10);

interface UserData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  address: string;
  phoneNumber: string;
  gender: string;
}

interface UpdateUserData {
  id: string;
  firstName: string;
  lastName: string;
  address: string;
}

const createNewUser = async (data: UserData): Promise<string> => {
  return new Promise(async (resolve, reject) => {
    try {
      // hash password
      const hashPasswordFromBcrypt = await hashUserPassword(data.password);

      // tạo user trong DB
      await db.User.create({
        email: data.email,
        password: hashPasswordFromBcrypt,
        firstName: data.firstName,
        lastName: data.lastName,
        address: data.address,
        phoneNumber: data.phoneNumber,
        gender: data.gender === '1' ? true : false,
        roleId: 'user' // Gán role mặc định
      });

      resolve("✅ Create a new user successful!");
    } catch (e) {
      reject(e);
    }
  });
};

const hashUserPassword = (password: string): Promise<string> => {
  return new Promise(async (resolve, reject) => {
    try {
      const hashPassword = await bcrypt.hashSync(password, salt);
      resolve(hashPassword);
    } catch (e) {
      reject(e);
    }
  })
}

const getAllUser = (): Promise<any[]> => {
  return new Promise(async (resolve, reject) => {
    try {
      const users = await db.User.findAll({
        raw: true,
      });
      resolve(users);
    } catch (e) {
      reject(e);
    }
  })
}

const getUserInfoById = (userId: string): Promise<any> => {
  return new Promise(async (resolve, reject) => {
    try {
      const user = await db.User.findOne({
        where: { id: userId },
        raw: true
      });
      if (user) {
        resolve(user);
      } else {
        resolve(null);
      }
    } catch (e) {
      reject(e);
    }
  })
}

const updateUser = (data: UpdateUserData): Promise<any[]> => {
  return new Promise(async (resolve, reject) => {
    try {
      const user = await db.User.findOne({
        where: { id: data.id }
      });
      if (user) {
        user.firstName = data.firstName;
        user.lastName = data.lastName;
        user.address = data.address;
        await user.save();

        // lấy danh sách user
        const allusers = await db.User.findAll();
        resolve(allusers);
      } else {
        resolve([]);
      }
    } catch (e) {
      reject(e);
    }
  })
}

// hàm xóa user
const deleteUserById = (userId: string): Promise<void> => {
  return new Promise(async (resolve, reject) => {
    try {
      const user = await db.User.findOne({
        where: { id: userId }
      });
      if (user) {
        await user.destroy();
      }
      resolve();
    } catch (e) {
      reject(e);
    }
  });
};

export default {
  createNewUser,
  getAllUser,
  getUserInfoById,
  updateUser,
  deleteUserById
};
