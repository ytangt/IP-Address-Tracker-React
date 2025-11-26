export interface LocationData {
  city: string;
  region: string;
  postalCode: string;
  timezone: string;
  lat: number;
  lng: number;
}

export interface IPData {
  ip: string;
  isp: string;
  location: LocationData;
}
