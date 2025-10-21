import { BadRequestException, ConflictException, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from "bcrypt"
import { Response } from 'express';
import { AdminService } from '../admin/admin.service';
import { Admin, AdminDocument } from '../admin/schemas/admin.schema';
import { CreateAdminDto } from '../admin/dto/create-admin.dto';
import { LoginAdminDto } from '../admin/dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly adminService: AdminService,
    private readonly jwtservice: JwtService
  ) {}

  private async genereteTokens(user: AdminDocument) {
    const paylod = {
      id: user._id,
      email: user.email,
      is_active: user.is_active,
      is_creator: user.is_creator,
    };
    const [accsessToken, refreshToken] = await Promise.all([
      this.jwtservice.sign(paylod, {
        secret: process.env.ACCESS_TOKEN_KEY,
        expiresIn: process.env.ACCESS_TOKEN_TIME as any,
      }),
      this.jwtservice.sign(paylod, {
        secret: process.env.REFRESH_TOKEN_KEY,
        expiresIn: process.env.REFRESH_TOKEN_TIME as any,
      }),
    ]);
    return { accsessToken, refreshToken };
  }

  async registration(createAdminDto: CreateAdminDto) {
    const candidate = await this.adminService.findAdminByEmail(createAdminDto.email);
    if (candidate) {
      throw new ConflictException("Bunday foydalanuvchi majud");
    }
    const newUser = await this.adminService.create(createAdminDto);
    return newUser;
  }

  async login(loginAdminDto: LoginAdminDto, res:Response) {
    const user = await this.adminService.findAdminByEmail(loginAdminDto.email);
    if (!user) {
      throw new UnauthorizedException("Parol yoki email notog'ri");
    }
    const confirmPassword = await bcrypt.compare(
      loginAdminDto.password,
      user.password
    );
    if (!confirmPassword) {
      throw new UnauthorizedException("Parol yoki email notog'ri");
    }

    const {accsessToken, refreshToken} = await this.genereteTokens(user)
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 7)
    user.refresh_token = hashedRefreshToken
    await user.save()

    res.cookie("refresh_token", refreshToken, {
      maxAge: Number(process.env.COOKIE_TIME),
      httpOnly: true
    });
    
    return{
        message: "Toriga otin",
        id: user.id,
        accsessToken
    }
  }

  async logout (refreshToken: string, res:Response){
    const userDate = await this.jwtservice.verify(refreshToken, {
      secret: process.env.REFRESH_sECTER_KEy
    });
    if(!userDate){
      throw new ForbiddenException("User not varified")
    }
    const user = await this.adminService.findOne(userDate.id)
    if(!user){
      throw new BadRequestException("Notog'ri token")
    }
    user.refresh_token = ""
    await user.save()

    res.clearCookie("refreshToken")
    return {
      message: "User Loged out"
    }

  }

  async refreshToken(adminId: string, refresh_token: string, res:Response){
    const decodToken = await this.jwtservice.decode(refresh_token)

    
    if (!decodToken) {
      throw new UnauthorizedException("Invalid token");
    }

    if(adminId !== decodToken["id"]){
      throw new ForbiddenException("Ruxsat erilmagan id")
    }
    const user = await this.adminService.findOne(adminId)

    if(!user || !user.refresh_token){
      throw new ForbiddenException("Foribbden")
    }

    const  {accsessToken, refreshToken} = await  this.genereteTokens(user)
    user.refresh_token = await bcrypt.hash(refreshToken, 7)
    await user.save()

    res.cookie("refreshToken", refreshToken, {
      maxAge: Number(process.env.COOKIE_TIME),
      httpOnly: true
    });
    return {
      message: "User refreshed",
      userId: user.id,
      accsessToken
    }
  }

}
