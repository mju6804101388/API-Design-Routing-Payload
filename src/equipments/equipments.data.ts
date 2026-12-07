export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'กล้องดิจิทัล Canon',
    type: 'camera',
    status: 'available',
    pricePerDay: 300,
    year: 2565,
  },
  {
    id: 2,
    name: 'กล้องถ่ายภาพ Sony',
    type: 'camera',
    status: 'borrowed',
    pricePerDay: 350,
    year: 2566,
  },
  {
    id: 3,
    name: 'โน้ตบุ๊ก Lenovo ThinkPad',
    type: 'laptop',
    status: 'available',
    pricePerDay: 250,
    year: 2564,
  },
  {
    id: 4,
    name: 'โน้ตบุ๊ก Dell Latitude',
    type: 'laptop',
    status: 'repair',
    pricePerDay: 250,
    year: 2563,
  },
  {
    id: 5,
    name: 'เซนเซอร์วัดอุณหภูมิ',
    type: 'sensor',
    status: 'available',
    pricePerDay: 80,
    year: 2567,
  },
  {
    id: 6,
    name: 'เซนเซอร์วัดความชื้น',
    type: 'sensor',
    status: 'borrowed',
    pricePerDay: 90,
    year: 2566,
  },
  {
    id: 7,
    name: 'โปรเจกเตอร์ Epson',
    type: 'projector',
    status: 'available',
    pricePerDay: 400,
    year: 2562,
  },
  {
    id: 8,
    name: 'โปรเจกเตอร์ BenQ',
    type: 'projector',
    status: 'borrowed',
    pricePerDay: 380,
    year: 2565,
  },
  {
    id: 9,
    name: 'กล้องเว็บแคม Logitech',
    type: 'camera',
    status: 'repair',
    pricePerDay: 100,
    year: 2561,
  },
  {
    id: 10,
    name: 'โน้ตบุ๊ก ASUS VivoBook',
    type: 'laptop',
    status: 'available',
    pricePerDay: 220,
    year: 2567,
  },
];
