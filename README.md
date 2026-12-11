# API Design: Routing & Payload

NestJS APIs สำหรับใบงาน: Books API และโจทย์ข้อ 6.1–6.3 ใช้ข้อมูลตัวอย่าง 10 รายการต่อทรัพยากรในหน่วยความจำ

## เริ่มใช้งาน

```bash
npm install
npm run start:dev
```

เซิร์ฟเวอร์เริ่มที่ `http://localhost:3000` และ API ใช้ prefix `/v1`:

- หนังสือ: `/v1/books` — คำขอตัวอย่างใน `books.http`
- ระบบยืมอุปกรณ์: `/v1/equipments` — `equipments.http`
- เมนูโรงอาหาร: `/v1/menus` — `menus.http`
- จองห้องประชุม: `/v1/bookings` — `bookings.http`

แต่ละ API รองรับการดูรายการแบบ pagination, ค้นหา, ดูรายการรายตัว, สร้าง, แก้ไข และลบ พร้อมตัวกรองและการตรวจสอบข้อมูลตามโจทย์

เปิดไฟล์ `.http` ที่ต้องการใน VS Code แล้วกด **Send Request** เหนือคำขอเพื่อทดลอง API
