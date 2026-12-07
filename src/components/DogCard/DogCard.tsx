import { Link } from 'react-router'
import type { Dog } from '../../types.ts'
import './DogCard.css'

type DogCardProps = {
  dog: Dog
}

export const DogCard = ({ dog }: DogCardProps) => {
  return (
    <article className="dog-card">
      <h2>{dog.name}</h2>

      <dl className="dog-card__details">
        <div>
          <dt>Waga</dt>
          <dd>{dog.weight} kg</dd>
        </div>

        <div>
          <dt>Cena</dt>
          <dd>{dog.price} PLN</dd>
        </div>
      </dl>

      <Link to={`/dogs/${dog.id}`}>Zobacz szczegóły</Link>
    </article>
  )
}
