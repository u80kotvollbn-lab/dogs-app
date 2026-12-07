import { useMemo, useState } from 'react'
import dogs from '../data/dogs.json'
import type { Dog } from '../types.ts'
import { DogCard } from '../components/DogCard/DogCard.tsx'
import { SortOrderType } from '../types/SortOrder.ts'
import { DogSizeType } from '../types/DogSize.ts'
import './Dogs.css'

const dogList: Dog[] = dogs as Dog[]

const getDogSize = (weight: number): DogSizeType => {
  if (weight <= 5) {
    return DogSizeType.SMALL
  }
  if (weight <= 10) {
    return DogSizeType.MEDIUM
  }
  return DogSizeType.LARGE
}

export const Dogs = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortOrder, setSortOrder] = useState<SortOrderType>(
    SortOrderType.DEFAULT,
  )
  const [size, setSize] = useState<DogSizeType>(DogSizeType.ALL)

  const filteredDogs = useMemo(
    () =>
      dogList.filter((dog) => {
        const inputValue = dog.name
          .toLowerCase()
          .includes(searchTerm.trim().toLowerCase())
        const filterValue =
          getDogSize(dog.weight) === size || size === DogSizeType.ALL

        return inputValue && filterValue
      }),
    [searchTerm, size],
  )

  const getSortedDogs = (list: Dog[]) => {
    switch (sortOrder) {
      case 'A-Z':
        return [...list].sort((a, b) => a.name.localeCompare(b.name, 'pl'))
      case 'Cena: od najniższej':
        return [...list].sort((a, b) => a.price - b.price)
      case 'Cena: od najwyższej':
        return [...list].sort((a, b) => b.price - a.price)
      default:
        return list
    }
  }

  const getDogsList = () => {
    if (filteredDogs.length === 0) {
      return <span>Nie znaleziono psów o podanej nazwie.</span>
    }
    return (
      <ul className="dogs-page__list">
        {getSortedDogs(filteredDogs).map((dog) => (
          <li key={dog.id}>
            <DogCard dog={dog} />
          </li>
        ))}
      </ul>
    )
  }

  const getSortMethod = () => {
    return Object.values(SortOrderType).map((sortOrder: string) => (
      <option key={sortOrder} value={sortOrder}>
        {sortOrder}
      </option>
    ))
  }

  const getSizes = () => {
    return Object.values(DogSizeType).map((size: string) => (
      <option key={size} value={size}>
        {size}
      </option>
    ))
  }

  return (
    <section className="dogs-page">
      <h1>Lista ras psów</h1>
      <div className="dogs-page__search">
        <label htmlFor="dog-search">Szukaj psa</label>

        <input
          id="dog-search"
          type="search"
          placeholder="Wpisz nazwę rasy..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>
      <div>
        <select
          value={size}
          onChange={(event) => setSize(event.target.value as DogSizeType)}
          className="dogs-page__search"
        >
          {getSizes()}
        </select>

        <select
          value={sortOrder}
          onChange={(event) =>
            setSortOrder(event.target.value as SortOrderType)
          }
        >
          {getSortMethod()}
        </select>
      </div>
      <div id="dogs-page__info">
        <p aria-live="polite">Znaleziono {filteredDogs.length} ras</p>
      </div>
      {getDogsList()}
    </section>
  )
}
