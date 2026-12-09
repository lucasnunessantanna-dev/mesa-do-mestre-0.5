import { describe, expect, it } from "vitest";
import { attributes, attributeValue, classDiscount } from "@/lib/attributes";

describe("atributos do personagem", () => {
  it("todo personagem tem força, defesa, agilidade, perícia e percepção", () => {
    expect(attributes.map((a) => a.name)).toEqual(["Força", "Defesa", "Agilidade", "Perícia", "Percepção"]);
  });
  it("guerreiro perde 2 ou 3 em força e defesa e de 7 a 9 em agilidade", () => {
    expect([2, 3]).toContain(classDiscount("guerreiro", "forca"));
    expect([2, 3]).toContain(classDiscount("guerreiro", "defesa"));
    expect(classDiscount("guerreiro", "agilidade")).toBeGreaterThanOrEqual(7);
    expect(classDiscount("guerreiro", "agilidade")).toBeLessThanOrEqual(9);
  });
  it("as classes são equilibradas: todas perdem o mesmo total, com dois atributos fortes e um fraco", () => {
    const of = (c: string) => attributes.map((a) => classDiscount(c, a.id));
    const total = (c: string) => of(c).reduce((x, y) => x + y, 0);
    for (const c of ["guerreiro", "mago", "arqueiro"]) {
      expect(total(c)).toBe(total("guerreiro"));
      expect(of(c).filter((d) => d <= 3)).toHaveLength(2);
      expect(of(c).filter((d) => d >= 7 && d <= 9)).toHaveLength(1);
    }
  });
  it("o desconto da classe sai do dado e o atributo nunca fica abaixo de 1", () => {
    expect(attributeValue(14, "guerreiro", "forca")).toBe(12);
    expect(attributeValue(3, "guerreiro", "agilidade")).toBe(1);
  });
});
