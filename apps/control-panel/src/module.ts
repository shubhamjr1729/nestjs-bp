import { Module } from '@nestjs/common';
import { ControlPanelController } from './controller';
import { ControlPanelService } from './service';
import { TestCommand } from './commands';
import { BoatModule } from '@libs/boat';
import { ConsoleModule } from '@squareboat/nest-console';
@Module({
  imports: [BoatModule, ConsoleModule],
  controllers: [ControlPanelController],
  providers: [ControlPanelService, TestCommand],
})
export class ControlPanelModule {}
