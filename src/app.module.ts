import { Module } from '@nestjs/common';
import { IpfsModule } from './ipfs/ipfs.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    IpfsModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
})
export class AppModule {}
