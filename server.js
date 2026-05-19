const express = require('express');
const path = require('path');
const app = express();

// Middleware: Cho phép truy cập file tĩnh (css, js, ảnh)
app.use(express.static(__dirname));

// Đường dẫn trang chủ
app.get('/', (req, res) => {
    // Trả về file index.html nằm cùng thư mục
    res.sendFile(path.join(__dirname, 'index.html'), (err) => {
        if (err) {
            console.error("Lỗi không tìm thấy file index.html:", err);
            res.status(404).send("Không tìm thấy file index.html!");
        }
    });
});

// Cổng chạy (Ưu tiên dùng cổng Render cấp, nếu không thì dùng 3000)
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Máy chủ đang chạy mượt nà tại port: ${port}`);
    console.log(`Đường dẫn __dirname hiện tại là: ${__dirname}`);
});