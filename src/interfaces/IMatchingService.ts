import { Driver } from "../entities/Driver";
import { Shipment } from "../entities/Shipment";
import { MatchResult } from "../entities/MatchResult";

export interface IMatchingService {
  execute(
    drivers: Driver[],
    shipments: Shipment[]
  ): {
    assignments: MatchResult[];
    unassignedShipments: Shipment[];
    unassignedDrivers: string[];
  };
}