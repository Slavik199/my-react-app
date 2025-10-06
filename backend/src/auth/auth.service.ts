import { Injectable, UnauthorizedException, ConflictException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

import { PrismaService } from '../common/services/prisma.service';
import { RedisService } from '../common/services/redis.service';
import { RegisterDto, LoginDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private redisService: RedisService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { username, email, password, displayName } = registerDto;

    // Check if user already exists
    const existingUser = await this.prisma.user.findFirst({
      where: {
        OR: [
          { email },
          { username },
        ],
      },
    });

    if (existingUser) {
      if (existingUser.email === email) {
        throw new ConflictException('Email already registered');
      }
      if (existingUser.username === username) {
        throw new ConflictException('Username already taken');
      }
    }

    // Hash password
    const saltRounds = 12;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Create user
    const user = await this.prisma.user.create({
      data: {
        username,
        email,
        passwordHash,
        emailVerified: false,
        preferredLanguage: 'uk',
        timezone: 'Europe/Kiev',
        profile: {
          create: {
            displayName: displayName || username,
            country: 'UA',
            isStreamer: false,
          },
        },
        wallet: {
          create: {
            coinsBalance: 0,
            uahBalance: 0,
          },
        },
        notificationPreferences: {
          create: {
            emailFollows: true,
            emailSubscriptions: true,
            emailDonations: true,
            pushFollows: true,
            pushSubscriptions: true,
            pushDonations: true,
          },
        },
      },
      include: {
        profile: true,
      },
    });

    // Generate email verification token (in real app, send email)
    const verificationToken = uuidv4();
    await this.redisService.set(
      `email_verification:${verificationToken}`,
      user.id,
      3600 // 1 hour
    );

    // Remove password hash from response
    const { passwordHash, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      message: 'User registered successfully. Please check your email for verification.',
      verificationToken, // In production, this would be sent via email
    };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Find user by email
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: {
        profile: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check if user is banned
    if (user.status === 'banned') {
      throw new UnauthorizedException('Account is banned');
    }

    if (user.status === 'suspended') {
      throw new UnauthorizedException('Account is suspended');
    }

    // Generate tokens
    const tokens = await this.generateTokens(user.id);

    // Update last login
    await this.prisma.user.update({
      where: { id: user.id },
      data: { updatedAt: new Date() },
    });

    // Store refresh token in Redis
    await this.redisService.set(
      `refresh_token:${user.id}`,
      tokens.refreshToken,
      7 * 24 * 3600 // 7 days
    );

    // Remove password hash from response
    const { passwordHash, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      ...tokens,
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      // Verify refresh token
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get('JWT_REFRESH_SECRET', 'dev-refresh-secret'),
      });

      // Check if refresh token exists in Redis
      const storedToken = await this.redisService.get(`refresh_token:${payload.sub}`);
      if (!storedToken || storedToken !== refreshToken) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      // Generate new tokens
      const tokens = await this.generateTokens(payload.sub);

      // Update refresh token in Redis
      await this.redisService.set(
        `refresh_token:${payload.sub}`,
        tokens.refreshToken,
        7 * 24 * 3600 // 7 days
      );

      return tokens;
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async logout(userId: string) {
    // Remove refresh token from Redis
    await this.redisService.del(`refresh_token:${userId}`);
    
    // In a more sophisticated system, you might also blacklist the access token
    return { message: 'Logged out successfully' };
  }

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: { profile: true },
    });

    if (user && await bcrypt.compare(password, user.passwordHash)) {
      const { passwordHash, ...result } = user;
      return result;
    }
    return null;
  }

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        profile: true,
        _count: {
          select: {
            followers: true,
            following: true,
          },
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const { passwordHash, ...userWithoutPassword } = user;
    return {
      ...userWithoutPassword,
      followerCount: user._count.followers,
      followingCount: user._count.following,
    };
  }

  async verifyEmail(token: string) {
    const userId = await this.redisService.get(`email_verification:${token}`);
    if (!userId) {
      throw new BadRequestException('Invalid or expired verification token');
    }

    await this.prisma.user.update({
      where: { id: userId },
      data: { emailVerified: true },
    });

    await this.redisService.del(`email_verification:${token}`);

    return { message: 'Email verified successfully' };
  }

  private async generateTokens(userId: string) {
    const payload = { sub: userId };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.get('JWT_SECRET'),
        expiresIn: this.configService.get('JWT_EXPIRES_IN', '15m'),
      }),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get('JWT_REFRESH_SECRET', 'dev-refresh-secret'),
        expiresIn: this.configService.get('JWT_REFRESH_EXPIRES_IN', '7d'),
      }),
    ]);

    return {
      accessToken,
      refreshToken,
    };
  }

  // Rate limiting helper
  async checkLoginAttempts(email: string): Promise<boolean> {
    const key = `login_attempts:${email}`;
    const attempts = await this.redisService.get(key);
    
    if (attempts && parseInt(attempts) >= 5) {
      throw new UnauthorizedException('Too many login attempts. Please try again later.');
    }
    
    return true;
  }

  async recordFailedLogin(email: string): Promise<void> {
    const key = `login_attempts:${email}`;
    const current = await this.redisService.get(key);
    const attempts = current ? parseInt(current) + 1 : 1;
    
    await this.redisService.set(key, attempts.toString(), 900); // 15 minutes
  }

  async clearFailedLogins(email: string): Promise<void> {
    await this.redisService.del(`login_attempts:${email}`);
  }
}