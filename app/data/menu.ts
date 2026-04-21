export type MenuItem = {
  name: string;
  description?: string;
  price: number;
};

export type MenuCategory = {
  title: string;
  items: MenuItem[];
};

// Fiyatları ve ürünleri buradan kolayca düzenleyebilirsiniz.
export const menu: MenuCategory[] = [
  {
    title: "Sıcak Kahveler",
    items: [
      { name: "Türk Kahvesi", description: "Geleneksel, bol köpüklü", price: 60 },
      { name: "Espresso", description: "Tek shot, yoğun aroma", price: 70 },
      { name: "Americano", description: "Espresso + sıcak su", price: 80 },
      { name: "Cappuccino", description: "Espresso, süt, süt köpüğü", price: 95 },
      { name: "Latte", description: "Yumuşak içimli sütlü kahve", price: 95 },
      { name: "Mocha", description: "Çikolata + espresso + süt", price: 110 },
      { name: "Flat White", description: "Çift shot espresso + süt", price: 105 },
    ],
  },
  {
    title: "Soğuk Kahveler",
    items: [
      { name: "Ice Americano", description: "Buzlu Americano", price: 90 },
      { name: "Ice Latte", description: "Buzlu sütlü kahve", price: 105 },
      { name: "Cold Brew", description: "12 saat demlenmiş soğuk kahve", price: 115 },
      { name: "Frappé", description: "Buzlu karışım, krema ile", price: 120 },
    ],
  },
  {
    title: "Tatlılar",
    items: [
      { name: "Cheesecake", description: "San Sebastian usulü", price: 130 },
      { name: "Brownie", description: "Bol çikolatalı", price: 110 },
      { name: "Tiramisu", description: "İtalyan klasiği", price: 135 },
      { name: "Cookie", description: "Günün kurabiyesi", price: 65 },
    ],
  },
  {
    title: "Atıştırmalıklar",
    items: [
      { name: "Avokadolu Tost", description: "Sourdough ekmek üzerinde", price: 160 },
      { name: "Kaşarlı Tost", description: "Günün ekmeği ile", price: 120 },
      { name: "Granola Kase", description: "Yoğurt, meyve, bal", price: 140 },
    ],
  },
];
