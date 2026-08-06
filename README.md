# Yueyue HSK

Website học tiếng Trung bằng Astro. Nội dung được lưu trong Content Collections, chưa cần database.

## Chạy website

```bash
npm install
npm run dev
```

Mở địa chỉ Astro in ra trong terminal, thường là `http://localhost:4321`.

## Thêm một bài học

Tạo file mới trong:

```text
src/content/lessons/hsk1/lesson-02.md
```

Giữ đúng các trường trong phần đầu file. Có thể copy `lesson-01.md` rồi thay nội dung.

Sau khi lưu, Astro sẽ tự tạo đường dẫn:

```text
/hsk/hsk1/lesson-02/
```

## Thêm cấp độ HSK

Tạo thư mục mới và bài đầu tiên:

```text
src/content/lessons/hsk2/lesson-01.md
```

Trong frontmatter, đổi:

```yaml
level: hsk2
levelTitle: HSK 2
```

Trang chủ sẽ tự xuất hiện cấp độ và bài học mới sau khi chạy build.

## Kiểm tra trước khi xuất bản

```bash
npm run build
```

Nếu schema hoặc YAML nhập sai, Astro sẽ báo vị trí lỗi trong terminal.
