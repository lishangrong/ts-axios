import { createError } from "../../src/helpers/error";
import { AxiosRequestConfig, AxiosResponse } from "../../src/types";

describe('helpers:error', () => {
  test('should create an Error with message, config, code, request, response and isAxiosError', () => {
    const request = new XMLHttpRequest()
    const config: AxiosRequestConfig = {method: 'post'}
    const response: AxiosResponse = {
      status: 200,
      statusText: 'OK',
      headers: null,
      request,
      config,
      data: {foo: 'bar'}
    }

    const err = createError('Boom!', config, 'SOMETHING', request, response)
    expect(err instanceof Error).toBeTruthy()
    expect(err.message).toBe('Boom!')
    expect(err.config).toBe(config)
    expect(err.code).toBe('SOMETHING')
    expect(err.request).toBe(request)
    expect(err.response).toBe(response)
    expect(err.isAxiosError).toBeTruthy()
  })
})