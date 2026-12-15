export type DogsData = {
  attributes: {
    name: string;
    description: string;
    female_height: {
      max: number;
      min: number;
    };
    female_weight: {
      max: number;
      min: number;
    }
  };
  id: string;
};