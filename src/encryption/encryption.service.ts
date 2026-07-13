import { Injectable, Logger } from '@nestjs/common';
import * as crypto from 'crypto';

const PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAyMt4CSCXpNZPH4FKPwF2
AolNI4DoNGiB2H4epJuq2ThpmtxarXLxrGOZczFfh4XaD/+uKTFaiIgg8SealN7Z
AjKVDw8iMMEmUXZA24KdwadlcN+8jiH81vMh2MR3qnk93R8UFs3tke69ulgFLcgz
lFWYoyEJaTiFw+uS73lJY7zXtgAk7zUi4kTNcLFi3zqyEPVM6diWlLgVBreYlPIE
YbHmpbeWc7Wny3ki1UMwGfmk+U4mELmLnWPvt0b4Ve5eGRcpVe2jitLyQxLceBAR
3caRibGNabknyHqVOsvEK9YM8UPU7QggfIkBju/XybzYE6Latlr13E9l3+8oFH+q
tQIDAQAB
-----END PUBLIC KEY-----`;

const PRIVATE_KEY = `-----BEGIN PRIVATE KEY-----
MIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQDIy3gJIJek1k8f
gUo/AXYCiU0jgOg0aIHYfh6km6rZOGma3FqtcvGsY5lzMV+HhdoP/64pMVqIiCDx
J5qU3tkCMpUPDyIwwSZRdkDbgp3Bp2Vw37yOIfzW8yHYxHeqeT3dHxQWze2R7r26
WAUtyDOUVZijIQlpOIXD65LveUljvNe2ACTvNSLiRM1wsWLfOrIQ9Uzp2JaUuBUG
t5iU8gRhsealt5ZztafLeSLVQzAZ+aT5TiYQuYudY++3RvhV7l4ZFylV7aOK0vJD
Etx4EBHdxpGJsY1puSfIepU6y8Qr1gzxQ9TtCCB8iQGO79fJvNgTotq2WvXcT2Xf
7ygUf6q1AgMBAAECggEABhra68381+1TvWQcohSAuYXiKCfzSYo69Gs1OrNkQ5F2
e7WR4FlKewgi/yKz7OFHUTx5m93hYCYuVjjQu6oPy8ACSdoGCjJOPmBHaUUjegUO
AL2Do2X68Xzo/U0twyt6tc02qchM++rG4eWNI47WVhiV31xerfsAqRaTyw5Xm5U1
m84Idfitix0aODN1LWCHdHh19lfaHkqYbYqQd15+G9y3krjcMev4oLmE3gX7NE2L
43DkmUgjzaDl6ZJVEvX9wHTU6R6mk2rl/tZqu1w0udgcn1hDNAiahZrukm6r2SiQ
Rxy88zdNmSfYZL+vwFwJv+B3+auFYA3f99JnLzVsqwKBgQD0PX9DU38vTK0JssOS
67nLAnq3NHZnFxbIxP42hEsXd32kf1/PkEAQPeIv3zSFTs4NrLGbLAQcKzQNS5Ke
snHjBSd6unFAwvLoPMPNM3ghbuUHNjGJK2rgn0Y6Foo51gUeAyCMEdf/r5MsIYP/
AxnpGNQhTsldM+fFIyXMkWZAKwKBgQDSdna/sru0lH6wqrYuGFQh8kfBP8GaJa5g
8goDu4llRRPFPSkWAvZLXc+4U7/sjOqZgaQNqlLW3sasWktZIldBQtu+B+m7z6oI
uyBhDi2tXrfNYlhuRsAJpREqKGIWEnVJIPqHHjZQizvyNQfg32ZTQj9LN6AtTzsO
YWz1vUFwnwKBgHlasQgPzar/yx59fyVaEMeo5LZwz7/rPfvlvXXzB6iSS5BXZZCp
WNt5FBC7M8pk3Ib43op+NVCVutg8S46klWe6YOJfDvShqLXxs0wbHb5m7k9GAxjn
xMP0/5zPJEEWcRZ3cU2HdC5r25Fa2c30iYRDPOuLzQuNRcSy8Q4S1J5fAoGAJN3L
f1j3uHIqnxfIQdrRIgEmwJtCdpYTLbg4ON8o+ixXgj1sbQanzhvovwksnWsxzSIA
csRbLnhnpNlMSZjSYAQuKeOI9fUye8ULrvSk27Gz0K5hfy+1g/r+PrxEMkmZce3s
9K4+JW2+Wncfoix/6CW6oJpl3In8dlBqncFBLVECgYBiULTaIO5YczLES6TsVgSU
qpDmueGJaXbGbKyl006zURa+Q/0sp+wyszcEZCDSt1FQYRhTu44iEyEWie+KU0xB
j/soLNK9AWNlD28aSGdg+sHU93fwkeNUvnxral3kH652arJnsWR9NBbqpEHJQOaM
3YRMpfHX7xuXy4WdU6Tu+A==
-----END PRIVATE KEY-----`;

@Injectable()
export class EncryptionService {
  private readonly logger = new Logger(EncryptionService.name);

  encrypt(payload: string) {
    try {
      const buffer = Buffer.from(payload, 'utf8');
      const encrypted = crypto.publicEncrypt(
        {
          key: PUBLIC_KEY,
          padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
          oaepHash: 'sha256',
        },
        buffer,
      );

      const data1 = encrypted.toString('base64');
      const data2 = crypto.createHash('sha256').update(data1).digest('hex');

      return { successful: true, error_code: '', data: { data1, data2 } };
    } catch (error) {
      this.logger.error('Encryption error', error as Error);
      return { successful: false, error_code: 'ENCRYPTION_FAILED', data: null };
    }
  }

  decrypt(data1: string, data2: string) {
    try {
      const hash = crypto.createHash('sha256').update(data1).digest('hex');
      if (hash !== data2) {
        return { successful: false, error_code: 'HASH_MISMATCH', data: null };
      }

      const buffer = Buffer.from(data1, 'base64');
      const decrypted = crypto.privateDecrypt(
        {
          key: PRIVATE_KEY,
          padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
          oaepHash: 'sha256',
        },
        buffer,
      );

      return { successful: true, error_code: '', data: { payload: decrypted.toString('utf8') } };
    } catch (error) {
      this.logger.error('Decryption error', error as Error);
      return { successful: false, error_code: 'DECRYPTION_FAILED', data: null };
    }
  }
}
