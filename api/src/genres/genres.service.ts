import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class GenresService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.genre.findMany({ include: { books: true } });
  }

  async findOne(id: number) {
    const genre = await this.prisma.genre.findUnique({ 
      where: { id }, 
      include: { books: true } 
    });
    if (!genre) throw new NotFoundException(`Genre with ID ${id} not found`);
    return genre;
  }

  create(data: { name: string }) {
    return this.prisma.genre.create({ data });
  }

  async update(id: number, data: { name: string }) {
    await this.findOne(id); // Ensure it exists first
    return this.prisma.genre.update({ where: { id }, data });
  }

  async remove(id: number) {
    await this.findOne(id); // Ensure it exists first
    return this.prisma.genre.delete({ where: { id } });
  }
}
