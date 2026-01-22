import axios from '../src'
import mergeConfig from '../src/core/mergeConfig'
import { deepMerge } from '../src/helpers/util'

describe('mergeConfig', () => {
  const defaults = axios.defaults

  test('should accept undefined for second argument', () => {
    expect(mergeConfig(defaults, undefined)).toEqual(defaults)
  })
  test('should accept an object for second argument', () => {
    expect(mergeConfig(defaults, {})).toEqual(defaults)
  })
  test('should not leave references', () => {
    const merge = mergeConfig(defaults, {})
    expect(merge).not.toBe(defaults)
    expect(merge.headers).not.toBe(defaults.headers)
  })
  test('should allow setting request options', () => {
    const config = {
      url: '__sample url__',
      params: '__sample params__',
      data: { foo: true }
    }

    const merge = mergeConfig(defaults, config)
    expect(merge.url).toBe(config.url)
    expect(merge.params).toBe(config.params)
    expect(merge.data).toEqual(config.data)
  })
  test('should not inherit request options', () => {
    const localDefaults = {
      url: '__sample url__',
      params: '__sample params__',
      data: { foo: true }
    }
    const merged = mergeConfig(localDefaults, {})
    expect(merged.url).toBeUndefined()
    expect(merged.params).toBeUndefined()
    expect(merged.data).toBeUndefined()
  })
  test('should return default headers if pass config2 with undefined', () => {
    expect(mergeConfig({ headers: 'x-mock-header' }, undefined)).toEqual({
      headers: 'x-mock-header'
    })
  })
  test('should merge auth, headers with defaults', () => {
    const merged = mergeConfig(
      {
        auth: undefined
      },
      {
        auth: {
          username: 'foo',
          password: 'test'
        }
      }
    )
    expect(merged).toEqual({
      auth: {
        username: 'foo',
        password: 'test'
      }
    })
    const merge2 = mergeConfig(
      { auth: { username: 'foo', password: 'test' } },
      {
        auth: { username: 'baz', password: 'foobar' }
      }
    )
    expect(merge2).toEqual({
      auth: {
        username: 'baz',
        password: 'foobar'
      }
    })
  })

  test('should overwrite auth, headers with non-object value', () => {
    const merged = mergeConfig(
      { headers: { common: { Accept: 'application/json, text/plain, */*' } } },
      { headers: null }
    )

    expect(merged).toEqual({ Headers: null })
  })
  test('should allow setting other options', () => {
    const merged = mergeConfig(defaults, { timeout: 123 })
    expect(merged.timeout).toBe(123)
  })
})
