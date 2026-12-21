import { Link, useOutletContext, useParams } from "react-router";
import type { DogsOutletContext } from "../layouts/DogsLayout.tsx";
import type { DogsData } from "../types/DogsData.ts";
import { useEffect, useState } from "react";

export const DogDetails = () => {
  const { id } = useParams();
  const { favorites, toggleFavorite } = useOutletContext<DogsOutletContext>();
  const [dogInfo, setDogInfo] = useState<DogsData | undefined>(undefined);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function fetchDogData() {
      try {
        const response = await fetch(`https://dogapi.dog/api/v2/breeds/${id}`);
        if (response.status === 404) {
          throw new Error("Nie znaleziono rasy o podanym identyfikatorze.");
        }

        const { data } = await response.json();

        setDogInfo(data);
      } catch (error: unknown) {
        if (error instanceof TypeError) {
          setErrorMessage("Brak połączenia.");
        } else if (error instanceof Error) {
          setErrorMessage(error.message);
        }
      } finally {
      }
    }

    fetchDogData();
  }, []);

  const getDogDetails = () => {
    if (!dogInfo) {
      return <p>{errorMessage}</p>;
    }

    const isFavorite = favorites.some((item) => item.id === dogInfo.id);

    return (
      <>
        <dl className="dog-details">
          <dt>Nazwa rasy</dt>
          <dd>
            <strong>{dogInfo.attributes.name}</strong>
          </dd>

          <dt>Waga</dt>
          <dd>
            <strong>{dogInfo.attributes.female_weight.max} kg</strong>
          </dd>

          <dt>Wzrost</dt>
          <dd>
            <strong>{dogInfo.attributes.female_height.max} cm</strong>
          </dd>

          <dt>Opis</dt>
          <dd>
            <strong>{dogInfo.attributes.description}</strong>
          </dd>

          <dt>Id</dt>
          <dd>
            <strong>{dogInfo.id}</strong>
          </dd>
        </dl>

        <button type="button" onClick={() => toggleFavorite(dog)}>
          {isFavorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
        </button>
      </>
    );
  };

  return (
    <>
      <h1>Szczegóły rasy</h1>
      <section>{getDogDetails()}</section>
      <Link to="/dogs">Wróć do listy ras psów</Link>
    </>
  );
};
