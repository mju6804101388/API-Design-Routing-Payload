# API Design: Routing & Payload

NestJS API สำหรับใบงานข้อ 6.1–6.3 โดยเก็บข้อมูลตัวอย่าง 10 รายการต่อทรัพยากรไว้ในหน่วยความจำ

## เริ่มใช้งาน

```bash
npm install
npm run start:dev
```

เซิร์ฟเวอร์เริ่มที่ `http://localhost:3000` และ API ใช้ prefix `/v1`:

- ระบบยืมอุปกรณ์: `/v1/equipments` — คำขอตัวอย่างใน `equipments.http`
- เมนูโรงอาหาร: `/v1/menus` — คำขอตัวอย่างใน `menus.http`
- จองห้องประชุม: `/v1/bookings` — คำขอตัวอย่างใน `bookings.http`

แต่ละ API รองรับการดูรายการแบบ pagination, การกรองตามโจทย์, ค้นหา, ดูรายการรายตัว, สร้าง, แก้ไข และลบ พร้อมตรวจสอบข้อมูลนำเข้า

เปิดไฟล์ `.http` ที่ต้องการใน VS Code แล้วกด **Send Request** เหนือคำขอเพื่อทดลอง API
