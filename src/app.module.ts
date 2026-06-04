import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { QrCodesModule } from './qr_codes/qr_codes.module';
import { AttendanceModule } from './attendance/attendance.module';
import { CommentsModule } from './comments/comments.module';
import { EventsModule } from './events/events.module';
import { NotificationsModule } from './notifications/notifications.module';
import { ReportsModule } from './reports/reports.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://jguzmandiaz02_db_user:6UeIzh3ZYn7xaEfU@cluster0.b3fd0nb.mongodb.net/codigosqr?retryWrites=true&w=majority'),
    UsersModule,
    ReportsModule,
    NotificationsModule,
    EventsModule,
    CommentsModule,
    AttendanceModule,
    QrCodesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
