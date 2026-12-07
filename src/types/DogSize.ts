export const DogSizeType = {
  ALL: 'Wszystkie',
  SMALL: 'Mały',
  MEDIUM: 'Średni',
  LARGE: 'Duży',
} as const

export type DogSizeType = (typeof DogSizeType)[keyof typeof DogSizeType]
