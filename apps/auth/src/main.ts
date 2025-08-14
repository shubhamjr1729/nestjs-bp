import { RestServer } from '@libs/boat';
import { AuthModule } from './module';
RestServer.make(AuthModule, {
  port: +process.env.APP_PORT,
  addValidationContainer: true,
});
