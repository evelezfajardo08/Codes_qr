import { Module } from '@nestjs/common';
import { QrCodesService } from './qr_codes.service';
import { QrCodesController } from './qr_codes.controller';

@Module({
  controllers: [QrCodesController],
  providers: [QrCodesService],
})
export class QrCodesModule {}
