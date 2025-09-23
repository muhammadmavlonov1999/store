import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import {PassportModule} from "@nestjs/passport";
import {ConfigModule} from "@nestjs/config";
import { PrismaModule } from "nestjs-prisma";

@Module({
  imports: [
    PrismaModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({}),
    ConfigModule
  ],
  exports: [
    PrismaModule,
    JwtModule,
    PassportModule,
    ConfigModule
  ]
})
export class SharedModule {}
