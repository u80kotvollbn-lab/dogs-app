export const SortOrderType = {
  DEFAULT: 'Domyślnie',
  NAME_ASC: 'A-Z',
  WEIGHT_ASC: 'Waga: od najniższej',
  WEIGHT_DESC: 'Waga: od najwyższej',
} as const

export type SortOrderType = (typeof SortOrderType)[keyof typeof SortOrderType]
