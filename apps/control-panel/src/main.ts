import { RestServer } from '@libs/boat';
import { ControlPanelModule } from './module';

RestServer.make(ControlPanelModule, {
  port: +process?.env?.APP_PORT,
  addValidationContainer: true,
});
