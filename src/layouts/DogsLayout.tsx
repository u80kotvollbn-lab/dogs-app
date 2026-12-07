import { useState } from 'react'
import { Outlet } from 'react-router'
import type { Dog } from '../types.ts'

export type DogsOutletContext = {
  favorites: Dog[]
  toggleFavorite: (dog: Dog) => void
}

export const DogsLayout = () => {
  const [favorites, setFavorites] = useState<Dog[]>([])

  const toggleFavorite = (dog: Dog) => {
    setFavorites((prev) =>
      prev.some((item) => item.id === dog.id)
        ? prev.filter((item) => item.id !== dog.id)
        : [...prev, dog],
    )
  }

  return <Outlet context={{ favorites, toggleFavorite }} />
}
