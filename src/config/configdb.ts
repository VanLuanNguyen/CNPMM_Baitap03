import { Sequelize } from 'sequelize';

// Tạo đối tượng Sequelize (kết nối tới DB)
const sequelize = new Sequelize('node_fulltask', 'root', '123456', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false
});

// Hàm kiểm tra kết nối
const connectDB = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}

export default connectDB;
