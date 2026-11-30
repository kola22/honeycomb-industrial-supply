import { describe, expect, it } from "vitest";
import { company, products, equipment, enquiryUrl } from "./catalog";

describe("Контакты и цены", () => {
  it("использует полученный телефон для звонков и WhatsApp", () => {
    expect(company.phone).toBe("+79081234455");
    expect(enquiryUrl("Иван", "89080000000", "Щебень 5–20")).toContain("https://wa.me/79081234455?");
  });
  it("не выдумывает цены продукции и техники", () => {
    expect([...products, ...equipment].map((item) => item.price)).toEqual(Array(7).fill("По запросу"));
  });
  it("включает введённые данные в заявку", () => {
    const text = new URL(enquiryUrl("Иван", "89080000000", "10 тонн щебня")).searchParams.get("text");
    expect(text).toBe("Здравствуйте! Меня зовут Иван. Телефон: 89080000000. 10 тонн щебня");
  });
});