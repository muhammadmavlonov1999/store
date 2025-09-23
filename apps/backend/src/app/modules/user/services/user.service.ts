import {BadRequestException, Injectable} from '@nestjs/common';
import {RegisterUser} from "api-interfaces";
import {PrismaService} from "nestjs-prisma";
import {User} from "@prisma/client";

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {
  }

  async createUser(payload: RegisterUser): Promise<User> {
    if (await this.getUserByEmail(payload.email)) {
      throw new BadRequestException(`Email ${payload.email} already used`);
    }

    return this.prisma.user.create({
      data: payload
    });
  }

  updateUser(id: number, userDto): Promise<User> {
    return this.prisma.user.update({
      where: {id},
      data: userDto
    })
  }

  getUserByEmail(email: string): Promise<User> {
    return this.prisma.user.findUnique({
      where: {email}
    })
  }

  getUserById(id: number): Promise<User> {
    return this.prisma.user.findUnique({where: {id}})
  }
}
