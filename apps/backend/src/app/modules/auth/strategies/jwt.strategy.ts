import {Injectable, UnauthorizedException} from "@nestjs/common";
import {PassportStrategy} from "@nestjs/passport";
import {ConfigService} from "@nestjs/config";
import {ExtractJwt, Strategy} from "passport-jwt";
import {User} from "@prisma/client";
import {JwtDto} from "../dtos/jwt.dto";
import {UserService} from "../../user/services/user.service";
import { Config } from "../../../common/configs/config.interface";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly userService: UserService,
              readonly configService: ConfigService<Config>) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.get('jwt.accessTokenSecret', { infer: true })
    })
  }

  async validate(payload: JwtDto): Promise<User> {
    const user: User = await this.userService.getUserById(payload.userId);

    if (!user) {
      throw new UnauthorizedException();
    }

    return user;
  }
}
