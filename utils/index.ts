export function pick<T, K extends keyof T>(obj: T, ...keys: K[]): Pick<T, K> {
  const result: any = {}
  keys.forEach((key) => {
    result[key] = obj[key]
  })
  return result
}

export function omit<T, K extends keyof T>(obj: T, ...keys: K[]): Omit<T, K> {
  const result: any = { ...obj }
  keys.forEach((key) => {
    delete result[key]
  })
  return result
}

export function getBaseUrl(url: string) {

}
export function downloadImg(url: string, callback: Function) {
  const xhr = new XMLHttpRequest()
  xhr.open('GET', url)
  xhr.responseType = 'blob'
  xhr.onload = () => {
    callback(xhr.response)
  }
  xhr.send(null)
}
// 使用Blob URL，渲染图片
export function renderImg(blob: Blob) {
  // return window.URL.createObjectURL(blob)
  return blob
}

export function getUrlBase64(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    let canvas: HTMLCanvasElement | null = document.createElement('canvas')
    const ctx = canvas?.getContext('2d')
    let img: HTMLImageElement = new Image()
    img.crossOrigin = 'Anonymous' // 开启img的“跨域”模式
    img.src = url
    img.onload = function () {
      canvas!.height = img.height
      canvas!.width = img.width
      ctx?.drawImage(img, 0, 0, img.width, img.height) // 参数可自定义
      const dataURL = canvas!.toDataURL('image/png', 1) // 获取Base64编码
      resolve(dataURL)
      canvas = null // 清除canvas元素
      img = null! // 清除img元素，使用非空断言
    }
    img.onerror = function () {
      reject(new Error(`Could not load image at ${url}`))
    }
  })
}

export function getRowAndCol(x: number, y: number) {
  const ceil = Math.ceil
  return { row: ceil(y / 100) - 1, col: ceil(x / 100) - 1 }
}
