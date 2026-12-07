export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';
export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  {
    id: 1,
    name: 'ข้าวกะเพราไก่',
    shop: 'ครัวป้าแดง',
    category: 'rice',
    price: 55,
    spicyLevel: 3,
  },
  {
    id: 2,
    name: 'ข้าวผัดหมู',
    shop: 'ครัวป้าแดง',
    category: 'rice',
    price: 50,
    spicyLevel: 1,
  },
  {
    id: 3,
    name: 'ข้าวมันไก่',
    shop: 'ร้านอิ่มอร่อย',
    category: 'rice',
    price: 60,
    spicyLevel: 0,
  },
  {
    id: 4,
    name: 'ผัดไทยกุ้งสด',
    shop: 'เส้นดี',
    category: 'noodle',
    price: 75,
    spicyLevel: 2,
  },
  {
    id: 5,
    name: 'ก๋วยเตี๋ยวต้มยำ',
    shop: 'เส้นดี',
    category: 'noodle',
    price: 65,
    spicyLevel: 4,
  },
  {
    id: 6,
    name: 'ก๋วยเตี๋ยวน้ำใส',
    shop: 'ร้านชามโต',
    category: 'noodle',
    price: 55,
    spicyLevel: 0,
  },
  {
    id: 7,
    name: 'ชาไทย',
    shop: 'เครื่องดื่มสดชื่น',
    category: 'drink',
    price: 35,
    spicyLevel: 0,
  },
  {
    id: 8,
    name: 'กาแฟเย็น',
    shop: 'เครื่องดื่มสดชื่น',
    category: 'drink',
    price: 45,
    spicyLevel: 0,
  },
  {
    id: 9,
    name: 'บัวลอย',
    shop: 'หวานละมุน',
    category: 'dessert',
    price: 40,
    spicyLevel: 0,
  },
  {
    id: 10,
    name: 'ลอดช่อง',
    shop: 'หวานละมุน',
    category: 'dessert',
    price: 35,
    spicyLevel: 0,
  },
];
