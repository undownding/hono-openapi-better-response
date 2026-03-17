import type { StandardJSONSchemaV1, StandardSchemaV1 } from '@standard-schema/spec'
import type { OpenAPIV3_1 } from 'openapi-types'
import { StatusCodes } from 'http-status-codes'
import { resolver } from 'hono-openapi'
import type { ToOpenAPISchemaContext } from '@standard-community/standard-openapi'

type ResolverReturnType = ReturnType<typeof resolver> & {
  options?: {
    /**
     * Override the media type of the request body, if not specified, it will be `application/json` for `json` target and `multipart/form-data` for `form` target.
     */
    media?: string
  } & Partial<ToOpenAPISchemaContext>
}

type ResponsesWithResolver = {
  [key: string]: ResponseObjectWithResolver
}

type ResponseObjectWithResolver =
  | (Omit<OpenAPIV3_1.ResponseObject, 'content'> & {
      content?: {
        [media: string]: MediaTypeObjectWithResolver
      }
    })
  | OpenAPIV3_1.ReferenceObject

type MediaTypeObjectWithResolver = Omit<OpenAPIV3_1.MediaTypeObject, 'schema'> & {
  schema?: OpenAPIV3_1.ReferenceObject | OpenAPIV3_1.SchemaObject | ResolverReturnType
}

export function OpenApiResponse<Schema extends StandardSchemaV1 & StandardJSONSchemaV1>(
  code: number,
  description: string,
  schema?: Schema,
): ResponsesWithResolver {
  const response: ResponseObjectWithResolver = {
    description,
  }
  if (schema) {
    response.content = {
      'application/json': {
        schema: resolver(schema),
      },
    }
  }
  return {
    [code]: response,
  }
}

export function OpenApiResponses(...responses: ResponsesWithResolver[]): ResponsesWithResolver {
  return Object.assign({}, ...responses)
}

const createOpenApiResponseByStatusCode = (code: number) => {
  return <Schema extends StandardSchemaV1 & StandardJSONSchemaV1>(
    description: string,
    schema?: Schema,
  ): ResponsesWithResolver => OpenApiResponse(code, description, schema)
}

export const OpenApiContinueResponse = createOpenApiResponseByStatusCode(StatusCodes.CONTINUE)
export const OpenApiSwitchingProtocolsResponse = createOpenApiResponseByStatusCode(
  StatusCodes.SWITCHING_PROTOCOLS,
)
export const OpenApiProcessingResponse = createOpenApiResponseByStatusCode(StatusCodes.PROCESSING)
export const OpenApiEarlyHintsResponse = createOpenApiResponseByStatusCode(StatusCodes.EARLY_HINTS)
export const OpenApiOkResponse = createOpenApiResponseByStatusCode(StatusCodes.OK)
export const OpenApiCreatedResponse = createOpenApiResponseByStatusCode(StatusCodes.CREATED)
export const OpenApiAcceptedResponse = createOpenApiResponseByStatusCode(StatusCodes.ACCEPTED)
export const OpenApiNonAuthoritativeInformationResponse = createOpenApiResponseByStatusCode(
  StatusCodes.NON_AUTHORITATIVE_INFORMATION,
)
export const OpenApiNoContentResponse = createOpenApiResponseByStatusCode(StatusCodes.NO_CONTENT)
export const OpenApiResetContentResponse = createOpenApiResponseByStatusCode(
  StatusCodes.RESET_CONTENT,
)
export const OpenApiPartialContentResponse = createOpenApiResponseByStatusCode(
  StatusCodes.PARTIAL_CONTENT,
)
export const OpenApiMultiStatusResponse = createOpenApiResponseByStatusCode(
  StatusCodes.MULTI_STATUS,
)
export const OpenApiMultipleChoicesResponse = createOpenApiResponseByStatusCode(
  StatusCodes.MULTIPLE_CHOICES,
)
export const OpenApiMovedPermanentlyResponse = createOpenApiResponseByStatusCode(
  StatusCodes.MOVED_PERMANENTLY,
)
export const OpenApiMovedTemporarilyResponse = createOpenApiResponseByStatusCode(
  StatusCodes.MOVED_TEMPORARILY,
)
export const OpenApiSeeOtherResponse = createOpenApiResponseByStatusCode(StatusCodes.SEE_OTHER)
export const OpenApiNotModifiedResponse = createOpenApiResponseByStatusCode(
  StatusCodes.NOT_MODIFIED,
)
export const OpenApiUseProxyResponse = createOpenApiResponseByStatusCode(StatusCodes.USE_PROXY)
export const OpenApiTemporaryRedirectResponse = createOpenApiResponseByStatusCode(
  StatusCodes.TEMPORARY_REDIRECT,
)
export const OpenApiPermanentRedirectResponse = createOpenApiResponseByStatusCode(
  StatusCodes.PERMANENT_REDIRECT,
)
export const OpenApiBadRequestResponse = createOpenApiResponseByStatusCode(StatusCodes.BAD_REQUEST)
export const OpenApiUnauthorizedResponse = createOpenApiResponseByStatusCode(
  StatusCodes.UNAUTHORIZED,
)
export const OpenApiPaymentRequiredResponse = createOpenApiResponseByStatusCode(
  StatusCodes.PAYMENT_REQUIRED,
)
export const OpenApiForbiddenResponse = createOpenApiResponseByStatusCode(StatusCodes.FORBIDDEN)
export const OpenApiNotFoundResponse = createOpenApiResponseByStatusCode(StatusCodes.NOT_FOUND)
export const OpenApiMethodNotAllowedResponse = createOpenApiResponseByStatusCode(
  StatusCodes.METHOD_NOT_ALLOWED,
)
export const OpenApiNotAcceptableResponse = createOpenApiResponseByStatusCode(
  StatusCodes.NOT_ACCEPTABLE,
)
export const OpenApiProxyAuthenticationRequiredResponse = createOpenApiResponseByStatusCode(
  StatusCodes.PROXY_AUTHENTICATION_REQUIRED,
)
export const OpenApiRequestTimeoutResponse = createOpenApiResponseByStatusCode(
  StatusCodes.REQUEST_TIMEOUT,
)
export const OpenApiConflictResponse = createOpenApiResponseByStatusCode(StatusCodes.CONFLICT)
export const OpenApiGoneResponse = createOpenApiResponseByStatusCode(StatusCodes.GONE)
export const OpenApiLengthRequiredResponse = createOpenApiResponseByStatusCode(
  StatusCodes.LENGTH_REQUIRED,
)
export const OpenApiPreconditionFailedResponse = createOpenApiResponseByStatusCode(
  StatusCodes.PRECONDITION_FAILED,
)
export const OpenApiRequestTooLongResponse = createOpenApiResponseByStatusCode(
  StatusCodes.REQUEST_TOO_LONG,
)
export const OpenApiRequestUriTooLongResponse = createOpenApiResponseByStatusCode(
  StatusCodes.REQUEST_URI_TOO_LONG,
)
export const OpenApiUnsupportedMediaTypeResponse = createOpenApiResponseByStatusCode(
  StatusCodes.UNSUPPORTED_MEDIA_TYPE,
)
export const OpenApiRequestedRangeNotSatisfiableResponse = createOpenApiResponseByStatusCode(
  StatusCodes.REQUESTED_RANGE_NOT_SATISFIABLE,
)
export const OpenApiExpectationFailedResponse = createOpenApiResponseByStatusCode(
  StatusCodes.EXPECTATION_FAILED,
)
export const OpenApiImATeapotResponse = createOpenApiResponseByStatusCode(StatusCodes.IM_A_TEAPOT)
export const OpenApiInsufficientSpaceOnResourceResponse = createOpenApiResponseByStatusCode(
  StatusCodes.INSUFFICIENT_SPACE_ON_RESOURCE,
)
export const OpenApiMethodFailureResponse = createOpenApiResponseByStatusCode(
  StatusCodes.METHOD_FAILURE,
)
export const OpenApiMisdirectedRequestResponse = createOpenApiResponseByStatusCode(
  StatusCodes.MISDIRECTED_REQUEST,
)
export const OpenApiUnprocessableEntityResponse = createOpenApiResponseByStatusCode(
  StatusCodes.UNPROCESSABLE_ENTITY,
)
export const OpenApiLockedResponse = createOpenApiResponseByStatusCode(StatusCodes.LOCKED)
export const OpenApiFailedDependencyResponse = createOpenApiResponseByStatusCode(
  StatusCodes.FAILED_DEPENDENCY,
)
export const OpenApiUpgradeRequiredResponse = createOpenApiResponseByStatusCode(
  StatusCodes.UPGRADE_REQUIRED,
)
export const OpenApiPreconditionRequiredResponse = createOpenApiResponseByStatusCode(
  StatusCodes.PRECONDITION_REQUIRED,
)
export const OpenApiTooManyRequestsResponse = createOpenApiResponseByStatusCode(
  StatusCodes.TOO_MANY_REQUESTS,
)
export const OpenApiRequestHeaderFieldsTooLargeResponse = createOpenApiResponseByStatusCode(
  StatusCodes.REQUEST_HEADER_FIELDS_TOO_LARGE,
)
export const OpenApiUnavailableForLegalReasonsResponse = createOpenApiResponseByStatusCode(
  StatusCodes.UNAVAILABLE_FOR_LEGAL_REASONS,
)
export const OpenApiInternalServerErrorResponse = createOpenApiResponseByStatusCode(
  StatusCodes.INTERNAL_SERVER_ERROR,
)
export const OpenApiNotImplementedResponse = createOpenApiResponseByStatusCode(
  StatusCodes.NOT_IMPLEMENTED,
)
export const OpenApiBadGatewayResponse = createOpenApiResponseByStatusCode(StatusCodes.BAD_GATEWAY)
export const OpenApiServiceUnavailableResponse = createOpenApiResponseByStatusCode(
  StatusCodes.SERVICE_UNAVAILABLE,
)
export const OpenApiGatewayTimeoutResponse = createOpenApiResponseByStatusCode(
  StatusCodes.GATEWAY_TIMEOUT,
)
export const OpenApiHttpVersionNotSupportedResponse = createOpenApiResponseByStatusCode(
  StatusCodes.HTTP_VERSION_NOT_SUPPORTED,
)
export const OpenApiInsufficientStorageResponse = createOpenApiResponseByStatusCode(
  StatusCodes.INSUFFICIENT_STORAGE,
)
export const OpenApiNetworkAuthenticationRequiredResponse = createOpenApiResponseByStatusCode(
  StatusCodes.NETWORK_AUTHENTICATION_REQUIRED,
)
