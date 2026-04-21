export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://soohouse.coffee";

export const SITE = {
  name: "SooHouse Coffee",
  legalName: "SooHouse Coffee Özlüce",
  tagline: "Özel kahveler ve sıcak bir atmosfer — Özlüce, Bursa",
  description:
    "SooHouse Coffee Özlüce; özenle demlenmiş espresso, filtre kahve ve taze tatlılar. Bursa Nilüfer Özlüce'de, sıcak bir mahalle kahvecisi.",
  locale: "tr_TR",
  phone: "05057797678",
  email: "merhaba@soohousecoffee.com",
  instagram: "https://www.instagram.com/soohousecoffee_ozluce",
  mapsUrl: "https://maps.app.goo.gl/xxZMi4jDTmp9i5GU6",
  address: {
    street: "Altınşehir, Muammer Aksoy Cd. No:77/C",
    locality: "Nilüfer",
    region: "Bursa",
    postalCode: "16230",
    country: "TR",
  },
  geo: { lat: 40.22504, lng: 28.907328 },
  hours: [
    { days: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], opens: "08:00", closes: "24:00" },
  ],
} as const;
