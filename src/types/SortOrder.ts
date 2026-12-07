export const SortOrderType = {
  DEFAULT: 'Domyślnie',
  NAME_ASC: 'A-Z',
  PRICE_ASC: 'Cena: od najniższej',
  PRICE_DESC: 'Cena: od najwyższej',
} as const

export type SortOrderType = (typeof SortOrderType)[keyof typeof SortOrderType]
