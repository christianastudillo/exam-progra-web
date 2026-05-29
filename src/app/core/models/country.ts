export interface Country {
  name: {
    common: string;
    official: string;
  };
  capital?: string[];
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
  maps?: {
    googleMaps: string;
    openStreetMaps: string;
  };
  population: number;
}