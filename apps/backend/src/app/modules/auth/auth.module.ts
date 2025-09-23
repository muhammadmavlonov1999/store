import { Module } from '@nestjs/common';
import { AuthController } from './controllers/auth.controller';
import { AuthService } from './services/auth.service';
import {UserModule} from "../user/user.module";
import {SharedModule} from "../shared/shared.module";
import {JwtStrategy} from "./strategies/jwt.strategy";
import {RefreshTokenStrategy} from "./strategies/refresh-token.strategy";

@Module({
  imports: [
    UserModule,
    SharedModule
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtStrategy,
    RefreshTokenStrategy
  ]
})
export class AuthModule {}
