import dogs from '../data/dogs.json'
import type { Dog } from '../types.ts'

const dogList: Dog[] = dogs as Dog[]

export const Dogs = () => {
  return (
    <section>
      <h1>Lista ras psów</h1>
      <p aria-live="polite">Znaleziono {dogList.length} ras</p>

      <ul>
        {dogList.map((dog) => (
          <li key={dog.id}>
            <h2>{dog.name}</h2>
            <p>
              Waga: {dog.weight} kg | Cena: {dog.price} PLN
            </p>
            <p>{dog.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
