import { IsInt, IsString } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  spaceId: number;

  @IsString()
  date: string; // YYYY-MM-DD

  @IsString()
  startTime: string; // HH:MM

  @IsString()
  endTime: string; // HH:MM
}
