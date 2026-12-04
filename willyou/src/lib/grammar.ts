export type Gender = "elle" | "lui";

/** Accord selon « Je m'adresse à : elle / lui ». */
export function accord<T>(gender: Gender, forms: { elle: T; lui: T }): T {
  return forms[gender];
}

/** Ex. : sur(gender) → « sûre » / « sûr ». */
export const fr = {
  sur: (g: Gender) => accord(g, { elle: "sûre", lui: "sûr" }),
  fiance: (g: Gender) => accord(g, { elle: "fiancée", lui: "fiancé" }),
  pret: (g: Gender) => accord(g, { elle: "prête", lui: "prêt" }),
  pronom: (g: Gender) => accord(g, { elle: "elle", lui: "il" }),
};
