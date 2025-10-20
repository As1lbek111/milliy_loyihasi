import { Body, Controller, Param, Post, Res } from "@nestjs/common";
import type { Response } from "express";
import { CookieGetter } from "../common/decorators/cookie-getter.decorat";
import { UserAuthService } from "./user-auth.service";
import { CreateUserDto } from "../users/dto/create-user.dto";
import { LoginUserDto } from "../users/dto/login-user.dto";

@Controller("auth")
export class UserAuthController {
  constructor(private readonly userAuthService: UserAuthService) {}

  @Post("registration")
  registration(@Body() createUserDto: CreateUserDto) {
    return this.userAuthService.registration(createUserDto);
  }

  @Post("login")
  login(
    @Body() loginUserDto: LoginUserDto,
    @Res({ passthrough: true }) res: Response
  ) {
    return this.userAuthService.login(loginUserDto, res);
  }

  @Post("logout")
  logout(
    @CookieGetter("refreshToken") refreshToken: string,
    @Res({ passthrough: true }) res: Response
  ) {
    return this.userAuthService.logout(refreshToken, res);
  }

  @Post(":id/refresh")
  refresh(
    @Param("id") id: string,
    @CookieGetter("refreshToken") refreshToken: string,
    @Res({ passthrough: true }) res: Response
  ) {
    return this.userAuthService.refreshToken(id, refreshToken, res);
  }
}
