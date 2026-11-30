import graniteSmall from "@/assets/granite-small.webp";
import graniteMedium from "@/assets/granite-medium.webp";
import limestone from "@/assets/limestone.webp";
import screenings from "@/assets/screenings.webp";
import excavator from "@/assets/excavator.webp";
import truck from "@/assets/truck.webp";
import loader from "@/assets/loader.webp";

export const company = { name: "Костя К", phone: "+79081234455", displayPhone: "+7 (908) 123-44-55" };
export const products = [
  { id: "granite-small", name: "Щебень гранитный", fraction: "5–20", image: graniteSmall, description: "Для бетона и железобетонных конструкций", tags: "Бетон · Фундаменты", price: "По запросу" },
  { id: "granite-medium", name: "Щебень гранитный", fraction: "20–40", image: graniteMedium, description: "Для дорог, фундаментов и дренажных систем", tags: "Дороги · Фундаменты", price: "По запросу" },
  { id: "limestone", name: "Щебень известняковый", fraction: "40–70", image: limestone, description: "Для отсыпки, дренажа и дорожного основания", tags: "Дренаж · Отсыпка", price: "По запросу" },
  { id: "screenings", name: "Отсев", fraction: "0–5", image: screenings, description: "Для благоустройства и укладки тротуарной плитки", tags: "Благоустройство · Отсыпка", price: "По запросу" },
];
export const equipment = [
  { id: "excavator", name: "Экскаватор", image: excavator, description: "Земляные работы, котлованы и траншеи", specification: "Объём ковша — уточняется", price: "По запросу" },
  { id: "truck", name: "Самосвал", image: truck, description: "Доставка материалов и вывоз грунта", specification: "Грузоподъёмность — уточняется", price: "По запросу" },
  { id: "loader", name: "Погрузчик", image: loader, description: "Погрузка, перемещение и планировка", specification: "Объём ковша — уточняется", price: "По запросу" },
];
export function enquiryUrl(name: string, phone: string, comment: string) {
  return `https://wa.me/${company.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Здравствуйте! Меня зовут ${name}. Телефон: ${phone}. ${comment}`)}`;
}