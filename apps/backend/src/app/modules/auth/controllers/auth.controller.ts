import {Body, Controller, Post, UseGuards, Request} from '@nestjs/common';
import {TokenResponse} from "api-interfaces";
import {LoginDto, RefreshTokenDto, RegisterDto} from "../dtos/auth.dto";
import {AuthService} from "../services/auth.service";
import {RefreshTokenGuard} from "../guards/refresh-token.guard";
import {RequestWithUser} from "../../shared/interfaces/request";
import {JwtAuthGuard} from "../guards/jwt-auth.guard";

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() loginDto: LoginDto): Promise<TokenResponse> {
    return this.authService.login(loginDto);
  }

  @Post('register')
  register(@Body() registerDto: RegisterDto): Promise<TokenResponse> {
    return this.authService.register(registerDto);
  }

  @Post('refresh')
  @UseGuards(RefreshTokenGuard)
  refresh(
    @Request() req: RequestWithUser,
    @Body() refreshTokenDto: RefreshTokenDto
  ): Promise<TokenResponse> {
    return this.authService.refreshToken(req.user);
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  logout(@Request() req: RequestWithUser) {
    return this.authService.logout(req.user);
  }
}
