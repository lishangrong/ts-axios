export function getAjaxRequest(): Promise<JasmineAjaxRequest> {
  return new Promise(function(resolve) {
    setTimeout(() => {
      return resolve(window.jasmine.Ajax.requests.mostRecent())
    }, 0)
  })
}
