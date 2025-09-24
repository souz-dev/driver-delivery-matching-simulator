import { IMatchingService } from "../interfaces/IMatchingService";
import { IStorageProvider } from "../interfaces/IStorageProvider";


export class MatchingController {
  constructor(
    private readonly matchingService: IMatchingService,
    private readonly storage: IStorageProvider
  ) {}

  async handle(body: any) {
    const { drivers, shipments } = body || {};

    if (!Array.isArray(drivers) || !Array.isArray(shipments)) {
      return { statusCode: 400, body: { error: "Body must contain 'drivers' and 'shipments' arrays" } };
    }
    if (drivers.length === 0) {
      return { statusCode: 400, body: { error: "Drivers list is empty" } };
    }
    if (shipments.length === 0) {
      return { statusCode: 400, body: { error: "Shipments list is empty" } };
    }

    try {
    
      const result = this.matchingService.execute(drivers, shipments);

      const s3ResultUrl = await this.storage.save(result);
      return {
        statusCode: 200,
        body: {
          ...result,         
          s3ResultUrl,
        },
      };
    } catch (err: any) {
      return {
        statusCode: 400,
        body: { error: err?.message ?? "Bad Request" },
      };
    }
  }
}
