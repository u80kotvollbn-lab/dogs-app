import { Link, useParams } from 'react-router'
import dogs from '../data/dogs.json'
import type { Dog } from '../types.ts'

const dogList: Dog[] = dogs as Dog[]

export const DogDetails = () => {
  const { id } = useParams()

  const getDogDetails = () => {
    const dog = dogList.find((dog) => dog.id === Number(id))

    if (!dog) {
      return <p>Nie znaleziono rasy o podanym identyfikatorze.</p>
    }

    return (
      <dl className="dog-details">
        <dt>Nazwa rasy</dt>
        <dd>
          <strong>{dog.name}</strong>
        </dd>

        <dt>Waga</dt>
        <dd>
          <strong>{dog.weight} kg</strong>
        </dd>

        <dt>Cena</dt>
        <dd>
          <strong>{dog.price} PLN</strong>
        </dd>

        <dt>Opis</dt>
        <dd>
          <strong>{dog.description}</strong>
        </dd>

        <dt>Id</dt>
        <dd>
          <strong>{dog.id}</strong>
        </dd>
      </dl>
    )
  }

  return (
    <>
      <h1>Szczegóły rasy</h1>
      <main>{getDogDetails()}</main>
      <Link to="/dogs">Wróć do listy ras psów</Link>
    </>
  )
}
