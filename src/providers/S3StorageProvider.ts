import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { IStorageProvider } from "../interfaces/IStorageProvider";
import { v4 as uuidv4 } from "uuid";

export class S3StorageProvider implements IStorageProvider {
  private s3: S3Client;
  private bucket: string;
  private region: string;

  constructor(bucket: string, region = process.env.PUBLIC_REGION || "sa-east-1") {
    this.s3 = new S3Client({ region });
    this.bucket = bucket;
    this.region = region;
  }

  async save(data: any): Promise<string> {
    const key = `matching-result-${Date.now()}-${uuidv4()}.json`;

    try {
      await this.s3.send(
        new PutObjectCommand({
          Bucket: this.bucket,
          Key: key,
          Body: JSON.stringify(data, null, 2),
          ContentType: "application/json",
        })
      );
    } catch (err) {
      console.error("S3 PutObject error:", err);
      throw err;
    }

    const signedUrl = await getSignedUrl(
      this.s3,
      new GetObjectCommand({ Bucket: this.bucket, Key: key }),
      { expiresIn: 60 * 60 } // 3600s
    );

    return signedUrl;
  }
}
