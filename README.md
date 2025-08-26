# Dự án CRUD Node.js với TypeScript

Đây là dự án CRUD (Create, Read, Update, Delete) được xây dựng bằng Node.js và TypeScript, sử dụng Express.js, Sequelize ORM và MySQL.

## Công nghệ sử dụng

- **TypeScript** - JavaScript với type checking
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize** - ORM cho database
- **MySQL** - Database
- **EJS** - Template engine
- **Bcrypt** - Hash password

## Cài đặt

1. Clone dự án:
```bash
git clone <repository-url>
cd baitap03
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Cấu hình database trong file `src/config/config.json`

4. Chạy migration để tạo database:
```bash
npx sequelize-cli db:migrate
```

## Scripts

- `npm run build` - Build dự án TypeScript thành JavaScript
- `npm run dev` - Chạy dự án trong chế độ development với ts-node
- `npm start` - Chạy dự án production từ thư mục dist/
- `npm run watch` - Build và watch thay đổi

## Cấu trúc dự án

```
src/
├── config/           # Cấu hình database và view engine
├── controller/       # Controllers xử lý request
├── models/          # Models Sequelize
├── routes/          # Định nghĩa routes
├── services/        # Business logic
├── views/           # EJS templates
├── migrations/      # Database migrations
└── server.ts        # Entry point
```

## API Endpoints

- `GET /` - Trang chủ
- `GET /home` - Trang home
- `GET /about` - Trang about
- `GET /crud` - Form tạo user
- `POST /post-crud` - Tạo user mới
- `GET /get-crud` - Danh sách users
- `GET /edit-crud?id=:id` - Form edit user
- `POST /put-crud` - Cập nhật user
- `GET /delete-crud?id=:id` - Xóa user

## Development

1. Chạy trong chế độ development:
```bash
npm run dev
```

2. Build và chạy production:
```bash
npm run build
npm start
```

## ✅ Hoàn thành chuyển đổi dự án sang TypeScript

### 🎯 Các cải tiến chính:
- **Type Safety**: Tất cả functions và variables đều có type annotations
- **Better Error Handling**: Xử lý lỗi tốt hơn với TypeScript
- **ES Modules**: Chuyển từ CommonJS sang ES modules (với CommonJS output)
- **Interface Definitions**: Định nghĩa rõ ràng cấu trúc dữ liệu
- **Development Experience**: IntelliSense và auto-completion tốt hơn

### 🚀 Trạng thái dự án:
- ✅ Server chạy thành công trên port 8080
- ✅ Database kết nối thành công
- ✅ Build TypeScript thành công
- ✅ Tất cả routes hoạt động bình thường

### 🔧 Fixes đã áp dụng:
- Sửa lỗi ES modules compatibility trong models/index.ts
- Cấu hình TypeScript cho CommonJS modules
- Xử lý import/export statements đúng cách
- Thêm proper type definitions cho Sequelize models
- Hardcoded database config để tránh JSON import issues

### 🎉 Kết quả:
Dự án đã hoạt động ổn định với TypeScript! Tất cả các chức năng CRUD vẫn hoạt động như cũ nhưng với sự bảo vệ types mạnh mẽ của TypeScript.
