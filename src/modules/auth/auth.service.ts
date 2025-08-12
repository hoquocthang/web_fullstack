import {
    BadRequestException,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
  import { JwtService } from '@nestjs/jwt';
  import { UsersService } from '../user/user.service';
  import { RegisterService } from '../regsister/register.service';
  import { RegisterDto } from './dto/register.dto';
  import * as bcrypt from 'bcrypt';
  import * as nodemailer from 'nodemailer';
  
  @Injectable()
  export class AuthService {
    constructor(
      private readonly usersService: UsersService,
      private readonly registerService: RegisterService,
      private readonly jwtService: JwtService,
    ) {}
  
    // LOGIN
    async validateUser(email: string, password: string): Promise<any> {
      const user = await this.usersService.findByEmail(email);
      if (user && await bcrypt.compare(password, user.password)) {
        const { password, ...result } = user;
        return result;
      }
      return null;
    }
  
    async login(email: string, password: string) {
      const user = await this.validateUser(email, password);
      if (!user) {
        throw new UnauthorizedException('Email hoặc mật khẩu không đúng');
      }
  
      const payload = { sub: user.id, email: user.email, role: user.role };
      return {
        access_token: this.jwtService.sign(payload),
        user,
      };
    }
  
    // REGISTER
    async register(dto: RegisterDto) {
        const { email, full_name, password, confirmPassword } = dto;
      
        if (password !== confirmPassword) {
          throw new BadRequestException('Mật khẩu xác nhận không khớp');
        }
      
        const existingUser = await this.usersService.findByEmail(email);
        const existingRegister = await this.registerService.findByEmail(email);
      
        if (existingUser || existingRegister) {
          throw new BadRequestException('Email đã tồn tại');
        }
      
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const hashedPassword = await bcrypt.hash(password, 10);
        const expires_at = new Date(Date.now() + 10 * 60 * 1000); // 10 phút
      
        await this.registerService.createRegister({
          email,
          full_name,
          password: hashedPassword,
          otp,
          expires_at,
          is_verified: false,
        });
      
        await this.sendOtpEmail(email, otp);
      
        return { message: 'Đăng ký thành công. Vui lòng kiểm tra email để xác thực.' };
      }
      
    // VERIFY OTP
    async verifyOtp(email: string, otp: string) {
      const reg = await this.registerService.findByEmailAndOtp(email, otp);
  
      if (!reg) throw new BadRequestException('OTP không đúng');
      if (reg.is_verified) throw new BadRequestException('Tài khoản đã xác nhận');
      if (new Date() > new Date(reg.expires_at)) {
        throw new BadRequestException('OTP đã hết hạn');
      }
  
      // Cập nhật trạng thái và chuyển sang bảng users
      await this.registerService.markVerified(reg.id);
      const username = reg.email.split('@')[0];
      await this.usersService.create({
        username,
        full_name: reg.full_name,
        email: reg.email,
        password: reg.password,
        role: 'user',
      });
  
      await this.registerService.remove(reg.id);
  
      return { message: 'Xác thực thành công, tài khoản đã được tạo' };
    }
  
    private async sendOtpEmail(email: string, otp: string) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
      });
  
      await transporter.sendMail({
        from: '"Ecommerce Shop" <thanghx2k2@gmail.com>',
        to: email,
        subject: 'Xác thực tài khoản',
        html: `<p>Mã OTP của bạn là: <b>${otp}</b></p>`,
      });
    }
  }
  