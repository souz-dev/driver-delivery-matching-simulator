import { IMatchingService } from "../interfaces/IMatchingService";
import { IDistanceCalculator } from "../interfaces/IDistanceCalculator";
import { Driver } from "../entities/Driver";
import { Shipment } from "../entities/Shipment";
import { MatchResult } from "../entities/MatchResult";
import { round2 } from "../utils/numbers";

const EPS = 1e-6;

export class MatchingService implements IMatchingService {
  constructor(private readonly distanceCalc: IDistanceCalculator) {}

  execute(drivers: Driver[], shipments: Shipment[]) {
    if (!drivers?.length) throw new Error("Drivers list is empty");
    if (!shipments?.length) throw new Error("Shipments list is empty");

    const available = [...drivers];
    const assignments: MatchResult[] = [];
    const unassignedShipments: Shipment[] = [];

    for (const shipment of shipments) {
      if (!available.length) {
        unassignedShipments.push(shipment);
        continue;
      }

      let min = Infinity;
      let candidates: Driver[] = [];

      for (const d of available) {
        const dist = this.distanceCalc.distance(d.lat, d.lng, shipment.lat, shipment.lng);
        if (dist + EPS < min) {
          min = dist;
          candidates = [d];
        } else if (Math.abs(dist - min) <= EPS) {
          candidates.push(d);
        }
      }

      let chosen: Driver;
      if (candidates.length === 1) {
        chosen = candidates[0];
      } else {
        chosen = candidates.reduce((a, b) =>
          a.deliveriesCompleted <= b.deliveriesCompleted ? a : b
        );
      }

      assignments.push({
        shipmentId: shipment.id,
        driverId: chosen.id,
        distanceKm: round2(min),
      });
      const idx = available.findIndex((d) => d.id === chosen.id);
      available.splice(idx, 1);
    }

    assignments.sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0));

    return {
      assignments,
      unassignedShipments,
      unassignedDrivers: available.map((d) => d.id),
    };
  }
}