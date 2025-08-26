import { Sequelize, DataTypes } from 'sequelize';
import userModel from './user';

// Lấy cấu hình database
const env = process.env.NODE_ENV || 'development';

// Cấu hình database trực tiếp thay vì đọc từ file JSON
const config = {
  development: {
    username: 'root',
    password: '123456',
    database: 'node_fulltask',
    host: 'localhost',
    dialect: 'mysql' as const,
    logging: false
  },
  test: {
    username: 'root',
    password: '123456',
    database: 'node_fulltask_test',
    host: 'localhost',
    dialect: 'mysql' as const,
    logging: false
  },
  production: {
    username: 'root',
    password: '123456',
    database: 'node_fulltask_prod',
    host: 'localhost',
    dialect: 'mysql' as const,
    logging: false
  }
};

interface DB {
  [key: string]: any;
  sequelize: Sequelize;
  Sequelize: typeof Sequelize;
  User: any;
}

const db: DB = {} as DB;

// Lấy cấu hình theo môi trường
const currentConfig = config[env as keyof typeof config];

// Tạo kết nối Sequelize
const sequelize = new Sequelize(
  currentConfig.database,
  currentConfig.username,
  currentConfig.password,
  {
    host: currentConfig.host,
    dialect: currentConfig.dialect,
    logging: currentConfig.logging
  }
);

// Khởi tạo models
db.User = userModel(sequelize, DataTypes);

// Thiết lập associations
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;
