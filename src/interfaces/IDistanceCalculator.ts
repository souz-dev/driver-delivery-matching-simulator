export interface IDistanceCalculator {
  distance(
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number
  ): number; // distância em km
}