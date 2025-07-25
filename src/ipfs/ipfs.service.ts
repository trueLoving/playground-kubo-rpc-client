import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { KuboRPCClient, create } from 'kubo-rpc-client';

@Injectable()
export class IpfsService {
  private client: KuboRPCClient;

  constructor(private configService: ConfigService) {
    const ipfsApiUrl = this.configService.get<string>('IPFS_API_URL');
    const projectId = this.configService.get<string>('IPFS_PROJECT_ID');
    const projectSecret = this.configService.get<string>('IPFS_PROJECT_SECRET');

    const auth =
      projectId && projectSecret
        ? 'Basic ' +
          Buffer.from(`${projectId}:${projectSecret}`).toString('base64')
        : undefined;

    this.client = create({
      url: ipfsApiUrl,
      headers: { authorization: auth || '' },
    });
  }
  async uploadFile(buffer: Express.Multer.File) {
    const { cid } = await this.client.add(buffer);
    return cid.toString();
  }

  async uploadJson(data: object) {
    const jsonString = JSON.stringify(data);
    const { cid } = await this.client.add(jsonString);
    return cid.toString();
  }
}
