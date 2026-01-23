import axios from '../../src/index'
import qs from 'qs'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import { AxiosError } from '../../src/helpers/error'

// document.cookie = 'a=b'
// axios.get('/more/get').then(res =>{
//   console.log('more:', res);
// })

// axios.post('http://127.0.0.1:8088/more/server2', {}, {
//   withCredentials: true
// }).then(res => {
//   console.log('more-post:', res);
// })

// const instance = axios.create({
//   xsrfCookieName: 'XSRF-TOKEN-D',
//   xsrfHeaderName: 'X-XSRF-TOKEN-D'
// })

// instance.get('/more/get').then(res =>{
//   console.log(res)
// })

// const instance = axios.create()
// function calculatePercentage(loaded: number, total: number) {
//   return Math.floor(loaded * 1.0) / total
// }
// function loadProgressBar() {
//   const setupStartProcess =() =>{
//     instance.interceptors.request.use(config =>{
//       NProgress.start()
//       return config
//     })
//   }
//   const setupUpdateProcess = () =>{
//     // 上传进度函数
//     const update = (e: ProgressEvent) => {
//       console.log(e)
//       NProgress.set(calculatePercentage(e.loaded, e.total))
//     }
//     instance.defaults.onDownloadProgress = update
//     instance.defaults.onUploadProgress = update
//   }

//   const setupStopProcess = () =>{
//     instance.interceptors.response.use(response =>{
//       NProgress.done()
//       return response
//     }, error =>{
//       NProgress.done()
//       return Promise.reject(error)
//     })
//   }

//   setupStartProcess()
//   setupUpdateProcess()
//   setupStopProcess()
// }
// loadProgressBar()

// const downloadEle = document.getElementById('download')
// downloadEle!.addEventListener('click', (e) =>{
//   instance.get('https://img.mukewang.com/5cc01a7b0001a33718720632.jpg')
// })

// const uploadEle = document.getElementById('upload')
// uploadEle!.addEventListener('click', e => {
//   const data = new FormData()
//   const fileEl = document.getElementById('file') as HTMLInputElement
//   if (fileEl.files) {
//     data.append('file', fileEl.files[0])

//     instance.post('/more/upload', data)
//   }
// })

axios.post('/more/post', { a: 1 }, {
  auth: {
    username: 'Aladdin',
    password: 'open sesame'
  }
}).then(res => {
  console.log('auth:', res);
})

// axios.get('/more/304').then(res => {
//   console.log('默认：', res);
// }).catch((e: AxiosError) => {
//   console.log('默认：',e.message);
// })

// axios.get('/more/304', {
//   validateStatus(status) {
//     return status >= 200 && status < 400
//   }
// }).then(res => {
//   console.log('重置：',res);
// }).catch((e: AxiosError) => {
//   console.log('重置：',e.message);
// })

// axios.get('/more/get', {
//   params: new URLSearchParams('a=b&c=d')
// }).then(res=> {
//   console.log('URLSearchParams:', res);
// })
// axios.get('/more/get', {
//   params: {
//     a: 1, b: 2, c: ['a', 'b', 'c']
//   }
// }).then(res => {
//   console.log('normal:', res);
// })
// const instance = axios.create({
//   paramsSerializer(params) {
//     return qs.stringify(params, {arrayFormat: 'brackets'})
//   }
// })
// instance.get('/more/get', {
//   params: {
//     a: 1, b: 2, c: ['a', 'b', 'c']
//   }
// }).then(res => {
//   console.log('oparamsSerializer:', res);
// })


// const instance = axios.create({
//   baseURL: 'https://img.mukewang.com/'
// })

// instance.get('5cc01a7b0001a33718720632.jpg')
// instance.get('https://img.mukewang.com/szimg/5becd5ad0001b89306000338-360-202.jpg')

// function getA() {
//   return axios.get('/more/A')
// }
// function getB() {
//   return axios.get('/more/B')
// }

// axios.all([getA(), getB()])
// .then(axios.spread(function(resA, resB){
//   console.log(resA.data);
//   console.log(resB.data);
// }))


// axios.all([getA(), getB()])
// .then(([resA, resB]) =>{
//   console.log(resA.data);
//   console.log(resB.data);
// })

// const fakeConfig = {
//   baseURL: 'https://www.baidu.com/',
//   url: '/user/12345',
//   params: {
//     idClient: 1,
//     idTest: 2,
//     testString: 'thisIsTest'
//   }
// }

// console.log(axios.getUri(fakeConfig));