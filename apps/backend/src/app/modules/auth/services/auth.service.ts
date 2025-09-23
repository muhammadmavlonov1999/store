import {BadRequestException, Injectable} from '@nestjs/common';
import {JwtService} from "@nestjs/jwt";
import {ConfigService} from "@nestjs/config";
import {RegisterUser, TokenResponse} from "api-interfaces";
import {User} from "@prisma/client";
import {LoginDto, RegisterDto} from "../dtos/auth.dto";
import {UserService} from "../../user/services/user.service";
import {hashValue, validateValue} from "../helpers/bcrypt";
import { Config } from '../../../common/configs/config.interface';
import {AccessTokenPayload} from "../interfaces/auth.interface";

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService,
              private readonly jwtService: JwtService,
              private readonly configService: ConfigService<Config>) {
  }

  async login(loginDto: LoginDto): Promise<TokenResponse> {
    const user: User = await this.userService.getUserByEmail(loginDto.email);

    if (!user) {
      throw new BadRequestException('Пользователь с таким адресом электронной почты не существует')
    }

    const passwordValid = await validateValue(loginDto.password, user.password);

    if (!passwordValid) {
      throw new BadRequestException('Неверный пароль');
    }

    return this.loginResponse(user);
  }

  async register(registerDto: RegisterDto): Promise<TokenResponse> {
    try {
      if (registerDto.password !== registerDto.confirmPassword) {
        throw new BadRequestException('Пароли не совпадают');
      }

      if (await this.userService.getUserByEmail(registerDto.email)) {
        throw new BadRequestException(`Email ${registerDto.email} уже используется`);
      }

      const hashedPassword: string = await hashValue(registerDto.password);

      const userData: RegisterUser = {
        email: registerDto.email,
        password: hashedPassword,
        avatar: registerDto.avatar,
        firstName: registerDto.firstName,
        lastName: registerDto.lastName,
      }

      const newUser: User = await this.userService.createUser(userData);
      return this.loginResponse(newUser);
    } catch (error) {
      throw error;
    }
  }

  refreshToken(user: User): Promise<TokenResponse> {
    return this.loginResponse(user);
  }

  async logout(user: User): Promise<void> {
    await this.updateRefreshToken(user.id, null);
  }

  private async loginResponse(user: User): Promise<TokenResponse> {
    const payload: AccessTokenPayload = {
      userId: user.id
    };

    const accessToken: string = this.generateAccessToken(payload);
    const refreshToken: string = this.generateRefreshToken(payload);

    const hashedRefresh: string = await hashValue(refreshToken);
    await this.updateRefreshToken(user.id, hashedRefresh);

    return {
      accessToken,
      refreshToken,
      userId: user.id,
    }
  }

  private updateRefreshToken(userId: number, refreshToken: string): Promise<User> {
    return this.userService.updateUser(userId, { refreshToken })
  }

  private generateAccessToken(payload: AccessTokenPayload): string {
    return this.jwtService.sign(payload, {
      secret: this.configService.get('jwt.accessTokenSecret', { infer: true }),
      expiresIn: this.configService.get('jwt.accessTokenExpiration', { infer: true }),
    });
  }

  private generateRefreshToken(payload: AccessTokenPayload): string {
    return this.jwtService.sign(payload, {
      secret: this.configService.get('jwt.refreshTokenSecret', { infer: true }),
      expiresIn: this.configService.get('jwt.refreshTokenExpiration', { infer: true }),
    });
  }
}
