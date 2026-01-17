import { AxiosPromise, AxiosRequestConfig, Method } from "../types";
import dispatchRequest from './dispatchRequest'

export default class Axios {
  // 修改request实现，兼容2个参数的情况
  request(url: any, config?: any): AxiosPromise {
    if (typeof url === 'string') {
      if (!config) {
        config = {}
      }
      config.url = url
    } else {
      config = url
    }
    return dispatchRequest(config)
  }

  get(url: string, config?: AxiosRequestConfig): AxiosPromise {
    return this._requestMethodWithoutData('get', url, config)
  }

  delete(url: string, config?: AxiosRequestConfig): AxiosPromise {
    return this._requestMethodWithoutData('delete', url, config)
  }
  head(url: string, config?: AxiosRequestConfig): AxiosPromise {
    return this._requestMethodWithoutData('head', url, config)
  }
  options(url: string, config?: AxiosRequestConfig): AxiosPromise {
    return this._requestMethodWithoutData('options', url, config)
  }

  post(url:string, data?:any, config?: AxiosRequestConfig): AxiosPromise {
    return this._requestMethodWittData('post', url, data, config)
  }
  put(url:string, data?:any, config?: AxiosRequestConfig): AxiosPromise {
    return this._requestMethodWittData('put', url, data, config)
  }
  patch(url:string, data?:any, config?: AxiosRequestConfig): AxiosPromise {
    return this._requestMethodWittData('patch', url, data, config)
  }

  _requestMethodWithoutData(method: Method, url: string, config?: AxiosRequestConfig): AxiosPromise {
    return this.request(Object.assign(config || {}, {
      method,
      url
    }))
  }
  _requestMethodWittData(method: Method, url: string, data?: any, config?: AxiosRequestConfig): AxiosPromise {
    return this.request(Object.assign(config || {}, {
      method,
      url,
      data
    }))
  }
}