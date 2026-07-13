import { ApiProperty } from '@nestjs/swagger';

export class DecryptResponseDataDto {
  @ApiProperty({ description: 'Decrypted payload' })
  payload!: string;
}

export class DecryptResponseDto {
  @ApiProperty({ description: 'Operation successful' })
  successful!: boolean;

  @ApiProperty({ description: 'Error code if any', example: '' })
  error_code!: string;

  @ApiProperty({ description: 'Decrypted response data', nullable: true, type: DecryptResponseDataDto })
  data!: DecryptResponseDataDto | null;
}
