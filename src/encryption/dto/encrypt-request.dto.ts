import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class EncryptRequestDto {
  @ApiProperty({
    description: 'Payload to encrypt',
    type: String,
    minLength: 0,
    maxLength: 2000,
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  payload!: string;
}
