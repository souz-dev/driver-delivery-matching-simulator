import { APIGatewayProxyHandler } from "aws-lambda";
import { STSClient, GetCallerIdentityCommand } from "@aws-sdk/client-sts";
import { MatchingController } from "./controllers/MatchingController";
import { MatchingService } from "./services/MatchingService";
import { HaversineDistanceCalculator } from "./providers/HaversineDistanceCalculator";
import { S3StorageProvider } from "./providers/S3StorageProvider";

const BUCKET = process.env.BUCKET_NAME || "shippify-public-file";

const distance = new HaversineDistanceCalculator();
const service = new MatchingService(distance);
const storage = new S3StorageProvider(BUCKET);
const controller = new MatchingController(service, storage);

export const main: APIGatewayProxyHandler = async (event) => {
const sts = new STSClient({ region: process.env.AWS_REGION || "sa-east-1" });
const ident = await sts.send(new GetCallerIdentityCommand({}));
console.log("[STS] account:", ident.Account, "arn:", ident.Arn);


  const body = event.body ? JSON.parse(event.body) : {};
  const { statusCode, body: payload } = await controller.handle(body);

  return {
    statusCode,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  };
};