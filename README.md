# openapi-better-response

`openapi-better-response` is a small TypeScript utility library for building OpenAPI 3.1 response objects quickly.

Current version: `1.1.0`.

It provides:

- A generic `OpenApiResponse` function that builds a `ResponsesObject` for any status code.
- A new `OpenApiResponses` function that merges multiple `ResponsesObject` values.
- A large set of prebuilt helpers such as `OpenApiOkResponse`, `OpenApiBadRequestResponse`, and `OpenApiInternalServerErrorResponse`.
- Standard Schema support via the `~standard` JSON Schema output API (targeting `draft-2020-12` for OAS 3.1).

## Installation

Install the package with your preferred package manager:

```bash
npm install openapi-better-response
```

```bash
pnpm add openapi-better-response
```

```bash
yarn add openapi-better-response
```

```bash
bun add openapi-better-response
```

## Build (for contributors)

This project uses Bun + tsdown.

```bash
bun install
bun run build
```

## Usage

### 1) Generic function

```ts
import { OpenApiResponse } from 'openapi-better-response'

const responses = OpenApiResponse(200, 'Success')
// => { 200: { description: 'Success' } }
```

### 2) Status helper

```ts
import { OpenApiCreatedResponse } from 'openapi-better-response'

const responses = OpenApiCreatedResponse('Resource created')
// => { 201: { description: 'Resource created' } }
```

### 3) With Standard Schema (Zod example)

If a Standard Schema-compatible object is provided, the library adds:

- `content['application/json'].schema`

The schema is generated from:

- `schema['~standard'].jsonSchema.output({ target: 'draft-2020-12' })`

```ts
import { OpenApiOkResponse } from 'openapi-better-response'
import { z } from 'zod'

const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
})

const responses = OpenApiOkResponse('User fetched', userSchema)
```

### 4) Merge multiple responses

Use `OpenApiResponses` to combine multiple response objects into one:

```ts
import {
  OpenApiOkResponse,
  OpenApiBadRequestResponse,
  OpenApiResponses,
} from 'openapi-better-response'

const responses = OpenApiResponses(
  OpenApiOkResponse('Success'),
  OpenApiBadRequestResponse('Invalid request'),
)
```

## API

```ts
OpenApiResponse(code: number, description: string, schema?) => OpenAPIV3_1.ResponsesObject
OpenApiResponses(...responses: OpenAPIV3_1.ResponsesObject[]) => OpenAPIV3_1.ResponsesObject
```

- `code`: HTTP status code.
- `description`: OpenAPI response description.
- `schema` (optional): a Standard Schema-compatible schema (`@standard-schema/spec`).
- `responses`: one or more response objects to merge; later entries override earlier keys when status codes collide.

## Exported Helper Families

The package exports helpers for many HTTP status codes:

- `1xx`: `OpenApiContinueResponse`, `OpenApiSwitchingProtocolsResponse`, ...
- `2xx`: `OpenApiOkResponse`, `OpenApiCreatedResponse`, `OpenApiNoContentResponse`, ...
- `3xx`: `OpenApiMovedPermanentlyResponse`, `OpenApiTemporaryRedirectResponse`, ...
- `4xx`: `OpenApiBadRequestResponse`, `OpenApiUnauthorizedResponse`, `OpenApiNotFoundResponse`, ...
- `5xx`: `OpenApiInternalServerErrorResponse`, `OpenApiBadGatewayResponse`, `OpenApiServiceUnavailableResponse`, ...

All helpers share the same signature:

```ts
(description: string, schema?) => OpenAPIV3_1.ResponsesObject
```

## Type Notes

- The library uses `openapi-types` types (`OpenAPIV3_1`).
- It is authored in TypeScript and ships both ESM and CJS builds.
