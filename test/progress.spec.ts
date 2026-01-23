import { request } from 'http'
import axios from '../src'
import { getAjaxRequest } from './helper'

describe('progress', () => {
  beforeEach(() => {
    jasmine.Ajax.install()
  })

  afterEach(() => {
    jasmine.Ajax.uninstall()
  })

  test('should add a download process handler', () => {
    const progrssSpy = jest.fn()
    axios('/foo', { onDownloadProgress: progrssSpy })
    return getAjaxRequest().then(request => {
      request.respondWith({
        status: 200,
        responseText: '{"foo": "bar"}'
      })

      expect(progrssSpy).toHaveBeenCalled()
    })
  })

  test('should add a upload progress handler', () => {
    const progressSpy = jest.fn()
    axios('/foo', { onUploadProgress: progressSpy })

    return getAjaxRequest().then(request => {
      // jasmine AJAX doesn't trgger upload events. waiting for jest-ajax fix
      // expect(progressSpy).toHaveBeenCalled()
    })
  })
})
