import React from 'react'
import { Writable } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import App from './App.jsx'

export function render() {
  return new Promise((resolve, reject) => {
    let html = ''
    const writable = new Writable({
      write(chunk, _encoding, callback) {
        html += chunk.toString()
        callback()
      },
    })

    writable.on('finish', () => resolve(html))
    writable.on('error', reject)

    const { pipe } = renderToPipeableStream(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
      {
        onAllReady() {
          pipe(writable)
        },
        onError(err) {
          reject(err)
        },
      }
    )
  })
}
