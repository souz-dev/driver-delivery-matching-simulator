import { IDistanceCalculator } from "../interfaces/IDistanceCalculator";

export class EuclideanDistanceCalculator implements IDistanceCalculator {
  distance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const dx = lat2 - lat1;
    const dy = lon2 - lon1;
    const degToKm = 111; // ~111 km por grau
    return Math.sqrt(dx * dx + dy * dy) * degToKm;
  }
}