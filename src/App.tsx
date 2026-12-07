import dogs from './data/dogs.json'
import type { Dog } from './types.ts'

const typedDogs: Dog[] = dogs as Dog[]

function App() {
  return (
    <>
      <h1>Psy ({typedDogs.length})</h1>
      <ul>
        {typedDogs.map((dog) => (
          <li key={dog.id}>
            {dog.name} — {dog.weight} kg — {dog.price} PLN
          </li>
        ))}
      </ul>
    </>
  )
}

export default App
