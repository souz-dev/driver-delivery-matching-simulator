export interface IStorageProvider {
  save(data: any): Promise<string>;
}