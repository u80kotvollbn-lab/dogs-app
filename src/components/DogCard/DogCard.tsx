import { Link } from 'react-router'
import './DogCard.css'
import type { DogsData } from '../../types/DogsData'

type DogCardProps = {
  dog: DogsData
}

export const DogCard = ({ dog }: DogCardProps) => {
  return (
    <article className="dog-card">
      <h2>{dog.attributes.name}</h2>

      <dl className="dog-card__details">
        <div>
          <dt>Waga</dt>
          <dd>{dog.attributes.female_weight.min} - {dog.attributes.female_weight.max} kg</dd>
        </div>

        <div>
          <dt>Wzrost</dt>
          <dd>{dog.attributes.female_weight.min} - {dog.attributes.female_height.max} cm</dd>
        </div>
      </dl>

      <Link to={`/dogs/${dog.id}`}>Zobacz szczegóły</Link>
    </article>
  )
}
