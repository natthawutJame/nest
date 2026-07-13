# NestJS Encryption API

## Overview
This NestJS project provides two REST endpoints:
- `POST /get-encrypt-data`
- `POST /get-decrypt-data`

It includes Swagger documentation and unit tests.

## Install
```bash
npm install
```

## Start Service
```bash
npm run start
```

By default, the server listens on `http://localhost:3000`.

## Swagger Documentation
Open `http://localhost:3000/api-docs` after starting the service.

## API Endpoints
### POST /get-encrypt-data
Request body:
```json
{
  "payload": "string"
}
```
Response:
```json
{
  "successful": true,
  "error_code": "",
  "data": {
    "data1": "string",
    "data2": "string"
  }
}
```

### POST /get-decrypt-data
Request body:
```json
{
  "data1": "string",
  "data2": "string"
}
```
Response:
```json
{
  "successful": true,
  "error_code": "",
  "data": {
    "payload": "string"
  }
}
```

## Run Tests
```bash
npm test
```
