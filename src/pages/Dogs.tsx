import { useMemo, useState, useEffect } from "react";
import { useOutletContext, useSearchParams } from "react-router";
import type { DogsOutletContext } from "../layouts/DogsLayout.tsx";
import { DogCard } from "../components/DogCard/DogCard.tsx";
import { SortOrderType } from "../types/SortOrder.ts";
import { DogSizeType } from "../types/DogSize.ts";
import "./Dogs.css";
import type { DogsData } from "../types/DogsData.ts";

const sortToParam: Record<SortOrderType, string | null> = {
  [SortOrderType.DEFAULT]: null,
  [SortOrderType.NAME_ASC]: "name-asc",
  [SortOrderType.WEIGHT_ASC]: "weight-asc",
  [SortOrderType.WEIGHT_DESC]: "weight-desc",
};

const paramToSort = (param: string | null): SortOrderType => {
  switch (param) {
    case "name-asc":
      return SortOrderType.NAME_ASC;
    case "weight-asc":
      return SortOrderType.WEIGHT_ASC;
    case "weight-desc":
      return SortOrderType.WEIGHT_DESC;
    default:
      return SortOrderType.DEFAULT;
  }
};

const sizeToParam: Record<DogSizeType, string | null> = {
  [DogSizeType.ALL]: null,
  [DogSizeType.SMALL]: "small",
  [DogSizeType.MEDIUM]: "medium",
  [DogSizeType.LARGE]: "large",
};

const paramToSize = (param: string | null): DogSizeType => {
  switch (param) {
    case "small":
      return DogSizeType.SMALL;
    case "medium":
      return DogSizeType.MEDIUM;
    case "large":
      return DogSizeType.LARGE;
    default:
      return DogSizeType.ALL;
  }
};

const getDogSize = (weight: number): DogSizeType => {
  if (weight <= 5) {
    return DogSizeType.SMALL;
  }
  if (weight <= 10) {
    return DogSizeType.MEDIUM;
  }
  return DogSizeType.LARGE;
};

export const Dogs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { favorites } = useOutletContext<DogsOutletContext>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [dogsList, setDogsList] = useState<DogsData[]>([]);
  const [isLoading, setLoader] = useState<boolean>(true);
  const sortOrder = paramToSort(searchParams.get("sort"));
  const size = paramToSize(searchParams.get("size"));

  // Pobierz dane z dogsAPI i przypisz do dogList
  useEffect(() => {
    async function getDogs() {
      try {

        const response = await fetch("https://dogapi.dog/api/v2/breeds");

        const { data } = await response.json();
        setDogsList(data);

      } catch (error) {

        console.log(error)

      } finally {

        setLoader(false);

      }
    }


    getDogs();

  }, []);

  const filteredDogs = useMemo(
    () =>
      dogsList.filter((dog) => {
        const inputValue = dog.attributes.name
          .toLowerCase()
          .includes(searchTerm.trim().toLowerCase());
        const filterValue =
          getDogSize(dog.attributes.female_weight.max) === size || size === DogSizeType.ALL;

        return inputValue && filterValue;
      }),
    [searchTerm, size, dogsList],
  );

  const getSortedDogs = (list: DogsData[]) => {
    switch (sortOrder) {
      case "A-Z":
        return [...list].sort((a, b) => a.attributes.name.localeCompare(b.attributes.name, "pl"));
      case "Waga: od najniższej":
        return [...list].sort((a, b) => a.attributes.female_weight.max - b.attributes.female_weight.max);
      case "Waga: od najwyższej":
        return [...list].sort((a, b) => b.attributes.female_weight.max - a.attributes.female_weight.max);
      default:
        return list;
    }
  };

  const getDogsList = () => {
    if (filteredDogs.length === 0) {
      return <span>Nie znaleziono psów o podanej nazwie.</span>;
    }
    return (
      <ul className="dogs-page__list">
        {getSortedDogs(filteredDogs).map((dog) => (
          <li key={dog.id}>
            <DogCard dog={dog} />
          </li>
        ))}
      </ul>
    );
  };

  const getSortMethod = () => {
    return Object.values(SortOrderType).map((sortOrder: string) => (
      <option key={sortOrder} value={sortOrder}>
        {sortOrder}
      </option>
    ));
  };

  const getSizes = () => {
    return Object.values(DogSizeType).map((size: string) => (
      <option key={size} value={size}>
        {size}
      </option>
    ));
  };

  const updateSortOrder = (value: SortOrderType) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      const param = sortToParam[value];
      if (param) {
        next.set("sort", param);
      } else {
        next.delete("sort");
      }
      return next;
    });
  };

  const updateSize = (value: DogSizeType) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      const param = sizeToParam[value];
      if (param) {
        next.set("size", param);
      } else {
        next.delete("size");
      }
      return next;
    });
  };

  if (isLoading) {
    return (
      <h1>Loading...</h1>
    )
  };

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
          onChange={(event) => updateSize(event.target.value as DogSizeType)}
          className="dogs-page__search"
        >
          {getSizes()}
        </select>

        <select
          value={sortOrder}
          onChange={(event) =>
            updateSortOrder(event.target.value as SortOrderType)
          }
        >
          {getSortMethod()}
        </select>
      </div>
      <div id="dogs-page__info">
        <p aria-live="polite">Znaleziono {filteredDogs.length} ras</p>
        <p>Ulubione rasy: {favorites.length}</p>
      </div>
      {getDogsList()}
    </section>
  );
};
