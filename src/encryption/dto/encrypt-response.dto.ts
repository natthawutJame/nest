import { ApiProperty } from '@nestjs/swagger';

export class EncryptResponseDataDto {
  @ApiProperty({ description: 'First encrypted value' })
  data1!: string;

  @ApiProperty({ description: 'Second encrypted value' })
  data2!: string;
}

export class EncryptResponseDto {
  @ApiProperty({ description: 'Operation successful' })
  successful!: boolean;

  @ApiProperty({ description: 'Error code if any', example: '' })
  error_code!: string;

  @ApiProperty({ description: 'Encrypted response data', nullable: true, type: EncryptResponseDataDto })
  data!: EncryptResponseDataDto | null;
}
