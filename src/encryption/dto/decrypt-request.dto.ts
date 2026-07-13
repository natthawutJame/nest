import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class DecryptRequestDto {
  @ApiProperty({ description: 'First encrypted value', type: String, required: true })
  @IsString()
  @IsNotEmpty()
  data1!: string;

  @ApiProperty({ description: 'Second encrypted value', type: String, required: true })
  @IsString()
  @IsNotEmpty()
  data2!: string;
}
