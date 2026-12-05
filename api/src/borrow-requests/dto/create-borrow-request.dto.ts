import { IsInt, IsString } from 'class-validator';

export class CreateBorrowRequestDto {
  @IsInt()
  bookId: number;

  @IsString()
  bookTitle: string;

  @IsString()
  bookAuthor: string;
}
