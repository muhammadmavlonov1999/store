import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { SharedModule } from './modules/shared/shared.module';
import {provideConfig} from "./common/providers/provide-config";

@Module({
  imports: [
    AuthModule,
    UserModule,
    SharedModule,
    provideConfig()
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
