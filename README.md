# Diffie-Hellman Visual Lab

Website mô phỏng thuật toán trao đổi khóa Diffie-Hellman bằng animation và visualization realtime.

## Mục tiêu dự án

Dự án được xây dựng nhằm giúp người dùng hiểu cách hoạt động của thuật toán Diffie-Hellman thông qua mô phỏng trực quan giữa Alice và Bob.

## Công nghệ sử dụng

* Next.js
* TypeScript
* Tailwind CSS
* Framer Motion

## Chức năng chính

* Mô phỏng trao đổi khóa Diffie-Hellman
* Tìm phần tử sinh (Generator Finder)
* Tính public key và shared key
* Mô phỏng realtime Alice ↔ Bob
* Mã hóa tin nhắn bằng shared key
* Eve Attack Demo

## Cách chạy project

### Cài package

```bash
npm install
```

### Chạy project

```bash
npm run dev
```

Mở trình duyệt:

```txt
http://localhost:3000
```

## Cấu trúc project

```txt
src/
├── app/
├── components/
├── lib/
```

## Tác giả

Sinh viên thực hiện đồ án thuật toán Diffie-Hellman trên nền tảng Jamstack.
