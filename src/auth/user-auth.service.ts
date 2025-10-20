import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";
import { Response } from "express";
import { UserService } from "../users/users.service";
import { CreateUserDto } from "../users/dto/create-user.dto";
import { User, UserDocument } from "../users/schemas/user.schema";

@Injectable()
export class UserAuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtservice: JwtService
  ) {}

  private async generateTokens(user: UserDocument) {
    const payload = {
      id: user._id,
      email: user.email,
      user_name: user.user_name,
      is_active: user.is_active,
    };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtservice.sign(payload, {
        secret: process.env.ACCESS_TOKEN_KEY,
        expiresIn: process.env.ACCESS_TOKEN_TIME as any,
      }),
      this.jwtservice.sign(payload, {
        secret: process.env.REFRESH_TOKEN_KEY,
        expiresIn: process.env.REFRESH_TOKEN_TIME as any,
      }),
    ]);

    return { accessToken, refreshToken };
  }

  

  async registration(createUserDto: CreateUserDto) {
    const existing = await this.userService.findUserByEmail(
      createUserDto.email
    );
    if (existing) {
      throw new ConflictException("User already exists");
    }

    const newUser = await this.userService.create(createUserDto);
    return {
      message: "User successfully registered",
      user: newUser,
    };
  }

  async login(body: { email: string; password: string }, res: Response) {
    const user = await this.userService.findUserByEmail(body.email);
    if (!user) throw new UnauthorizedException("Invalid email or password");

    const valid = await bcrypt.compare(body.password, user.password);
    if (!valid) throw new UnauthorizedException("Invalid email or password");

    const { accessToken, refreshToken } = await this.generateTokens(user);
    const hashedRefresh = await bcrypt.hash(refreshToken, 7);

    user.refresh_token = hashedRefresh;
    await user.save();

    res.cookie("refreshToken", refreshToken, {
      maxAge: Number(process.env.COOKIE_TIME) || 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    return {
      message: "Logged in successfully",
      id: user._id,
      accessToken,
    };
  }

  async logout(refreshToken: string, res: Response) {
    try {
      const userData = await this.jwtservice.verifyAsync(refreshToken, {
        secret: process.env.REFRESH_TOKEN_KEY,
      });
      const user = await this.userService.findOne(userData.id);

      if (!user) throw new BadRequestException("Invalid token");
      user.refresh_token = "";
      await user.save();

      res.clearCookie("refreshToken");
      return { message: "Logged out" };
    } catch (e) {
      throw new ForbiddenException("Logout error");
    }
  }

  async refreshToken(userId: string, oldRefresh: string, res: Response) {
    const decoded: any = this.jwtservice.decode(oldRefresh);
    if (!decoded || decoded.id !== userId) {
      throw new ForbiddenException("Access denied");
    }

    const user = await this.userService.findOne(userId);
    if (!user || !user.refresh_token) {
      throw new ForbiddenException("Refresh token not found");
    }

    const valid = await bcrypt.compare(oldRefresh, user.refresh_token);
    if (!valid) throw new ForbiddenException("Invalid refresh token");

    const { accessToken, refreshToken } = await this.generateTokens(user);
    user.refresh_token = await bcrypt.hash(refreshToken, 7);
    await user.save();

    res.cookie("refreshToken", refreshToken, {
      maxAge: Number(process.env.COOKIE_TIME) || 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    return {
      message: "Token refreshed",
      id: user._id,
      accessToken,
    };
  }
}
