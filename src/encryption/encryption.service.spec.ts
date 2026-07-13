import { Test, TestingModule } from '@nestjs/testing';
import { EncryptionService } from './encryption.service';

describe('EncryptionService', () => {
  let service: EncryptionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EncryptionService],
    }).compile();

    service = module.get<EncryptionService>(EncryptionService);
  });

  it('encrypts and decrypts payload successfully', () => {
    const payload = 'Hello NestJS';
    const encryptResult = service.encrypt(payload);

    expect(encryptResult.successful).toBe(true);
    expect(encryptResult.error_code).toBe('');
    expect(encryptResult.data).toBeDefined();
    expect(encryptResult.data?.data1).toBeTruthy();
    expect(encryptResult.data?.data2).toBeTruthy();

    const decryptResult = service.decrypt(encryptResult.data!.data1, encryptResult.data!.data2);

    expect(decryptResult.successful).toBe(true);
    expect(decryptResult.error_code).toBe('');
    expect(decryptResult.data?.payload).toBe(payload);
  });

  it('rejects decrypt when hash mismatch', () => {
    const result = service.decrypt('invalidData', 'badHash');
    expect(result.successful).toBe(false);
    expect(result.error_code).toBe('HASH_MISMATCH');
    expect(result.data).toBeNull();
  });
});
