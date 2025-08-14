import { Module } from '@nestjs/common';
import { AuthController } from './controller';
import { AuthService } from './service';
import { BoatModule } from '@libs/boat';

@Module({
  imports: [BoatModule],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
