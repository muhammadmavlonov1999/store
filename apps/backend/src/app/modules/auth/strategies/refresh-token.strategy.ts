import {Injectable, UnauthorizedException} from "@nestjs/common";
import {PassportStrategy} from "@nestjs/passport";
import {ConfigService} from "@nestjs/config";
import {ExtractJwt, Strategy} from "passport-jwt";
import { Request } from 'express';
import {User} from "@prisma/client";
import {JwtDto} from "../dtos/jwt.dto";
import {UserService} from "../../user/services/user.service";
import { Config } from "../../../common/configs/config.interface";
import {validateValue} from "../helpers/bcrypt";

@Injectable()
export class RefreshTokenStrategy extends PassportStrategy(Strategy, 'refreshToken') {
  constructor(private readonly userService: UserService,
              readonly configService: ConfigService<Config>) {
    super({
      jwtFromRequest: ExtractJwt.fromBodyField('refreshToken'),
      secretOrKey: configService.get('jwt.refreshTokenSecret', {infer: true}),
      passReqToCallback: true
    });
  }

  async validate(req: Request, payload: JwtDto): Promise<User> {
    const refreshToken = req?.body?.refreshToken;

    if (!refreshToken) {
      throw new UnauthorizedException('Нет refresh токена');
    }

    const user: User = await this.userService.getUserById(payload.userId);

    if (!user) {
      throw new UnauthorizedException();
    }

    const refreshTokenValid = await validateValue(refreshToken, user.refreshToken)

    if (!refreshTokenValid) {
      throw new UnauthorizedException('Неверный refresh токен');
    }

    return user;
  }
}
