import { Body, Controller, Param, ParseIntPipe, Post, Req, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Response } from 'express';
import { CookieGetter } from '../common/decorators/cookie-getter.decorat';
import { CreateAdminDto } from '../admin/dto/create-admin.dto';
import { LoginAdminDto } from '../admin/dto/login.dto';

@Controller("auth/admin")
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post("registration")
  registration(@Body() createAdminDto: CreateAdminDto) {
    return this.authService.registration(createAdminDto);
  }
  
  @Post("login")
  login(
    @Body() loginAdminDto: LoginAdminDto,
    @Res({ passthrough: true }) res: Response
  ) {
    return this.authService.login(loginAdminDto, res);
  }

  @Post("logout")
  logout(
    @CookieGetter("refreshToken") refreshToken:string,
    @Res({passthrough:true}) res: Response
  ) {
    return this.authService.logout(refreshToken,res);
  }

  @Post(":id/refresh")
  refresh(
    @Param("id") id: string,
    @CookieGetter("refreshToken") refreshToken: string,
    @Res({passthrough :true}) res:Response
  ){
    return this.authService.refreshToken(id, refreshToken, res)
  }
}
