import dogs from '../data/dogs.json'
import type { Dog } from '../types.ts'
import { DogCard } from '../components/DogCard/DogCard.tsx'

const dogList: Dog[] = dogs as Dog[]

export const Dogs = () => {
  return (
    <section>
      <h1>Lista ras psów</h1>
      <p aria-live="polite">Znaleziono {dogList.length} ras</p>

      <ul>
        {dogList.map((dog) => (
          <li key={dog.id}>
            <DogCard dog={dog} />
          </li>
        ))}
      </ul>
    </section>
  )
}
