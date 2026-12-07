import { useMemo, useState } from 'react'
import dogs from '../data/dogs.json'
import type { Dog } from '../types.ts'
import { DogCard } from '../components/DogCard/DogCard.tsx'
import './Dogs.css'

const dogList: Dog[] = dogs as Dog[]

export const Dogs = () => {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredDogs = useMemo(
    () =>
      dogList.filter((dog) => {
        const inputValue = dog.name
          .toLowerCase()
          .includes(searchTerm.trim().toLowerCase())

        return inputValue
      }),
    [searchTerm],
  )

  const getDogsList = () => {
    if (filteredDogs.length === 0) {
      return <span>Nie znaleziono psów o podanej nazwie.</span>
    }
    return (
      <ul className="dogs-page__list">
        {filteredDogs.map((dog) => (
          <li key={dog.id}>
            <DogCard dog={dog} />
          </li>
        ))}
      </ul>
    )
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
      <div id="dogs-page__info">
        <p aria-live="polite">Znaleziono {filteredDogs.length} ras</p>
      </div>
      {getDogsList()}
    </section>
  )
}
