import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { DecryptRequestDto } from './dto/decrypt-request.dto';
import { DecryptResponseDto } from './dto/decrypt-response.dto';
import { EncryptRequestDto } from './dto/encrypt-request.dto';
import { EncryptResponseDto } from './dto/encrypt-response.dto';
import { EncryptionService } from './encryption.service';

@ApiTags('encryption')
@Controller()
export class EncryptionController {
  constructor(private readonly encryptionService: EncryptionService) {}

  @Post('get-encrypt-data')
  @ApiOperation({ summary: 'Encrypt payload' })
  @ApiResponse({ status: 201, description: 'Encrypted data returned', type: EncryptResponseDto })
  encrypt(@Body() body: EncryptRequestDto): EncryptResponseDto {
    return this.encryptionService.encrypt(body.payload);
  }

  @Post('get-decrypt-data')
  @ApiOperation({ summary: 'Decrypt payload' })
  @ApiResponse({ status: 201, description: 'Decrypted payload returned', type: DecryptResponseDto })
  decrypt(@Body() body: DecryptRequestDto): DecryptResponseDto {
    return this.encryptionService.decrypt(body.data1, body.data2);
  }
}
