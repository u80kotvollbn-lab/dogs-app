import { Link, useOutletContext, useParams } from 'react-router'
import dogs from '../data/dogs.json'
import type { Dog } from '../types.ts'
import type { DogsOutletContext } from '../layouts/DogsLayout.tsx'

const dogList: Dog[] = dogs as Dog[]

export const DogDetails = () => {
  const { id } = useParams()
  const { favorites, toggleFavorite } = useOutletContext<DogsOutletContext>()

  const getDogDetails = () => {
    const dog = dogList.find((dog) => dog.id === Number(id))

    if (!dog) {
      return <p>Nie znaleziono rasy o podanym identyfikatorze.</p>
    }

    const isFavorite = favorites.some((item) => item.id === dog.id)

    return (
      <>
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

        <button type="button" onClick={() => toggleFavorite(dog)}>
          {isFavorite ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
        </button>
      </>
    )
  }

  return (
    <>
      <h1>Szczegóły rasy</h1>
      <section>{getDogDetails()}</section>
      <Link to="/dogs">Wróć do listy ras psów</Link>
    </>
  )
}
