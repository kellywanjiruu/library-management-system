import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
        bookTitle: dto.bookTitle,
        bookAuthor: dto.bookAuthor,
        status: 'REQUESTED',
      },
    });
  }

  async updateStatus(id: number, status: string) {
    const request = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!request) throw new NotFoundException('Request not found');

    let fineAmount = request.fineAmount;
    let returnDate = request.returnDate;
    let dueDate = request.dueDate;

    if (status === 'BORROWED' && !dueDate) {
      // Set due date to 14 days from now
      const d = new Date();
      d.setDate(d.getDate() + 14);
      dueDate = d;
    } else if (status === 'RETURNED') {
      returnDate = new Date();
      if (dueDate) {
        // Calculate fine if returned late
        fineAmount = calculateFine(dueDate, returnDate);
      }
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status: status as any, fineAmount, returnDate, dueDate },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: { user: { select: { name: true, email: true } } },
    });
  }
}
