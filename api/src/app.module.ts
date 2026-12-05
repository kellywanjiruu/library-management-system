import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './prisma/prisma.service';
import { BooksModule } from './books/books.module';
import { GenresModule } from './genres/genres.module';
import { AuthModule } from './auth/auth.module';
import { BorrowRequestsModule } from './borrow-requests/borrow-requests.module'; // <-- ADD
import { BookingsModule } from './bookings/bookings.module'; // <-- ADD

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    BooksModule, 
    GenresModule, 
    AuthModule,
    BorrowRequestsModule, // <-- ADD
    BookingsModule, // <-- ADD
  ],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class AppModule {}
