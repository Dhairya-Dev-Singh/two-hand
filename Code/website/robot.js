let port = null, writer = null

export const connected = () => writer != null

export async function connect(heard) {
  if (!navigator.serial) throw new Error('this browser cannot use USB, open the page in Chrome')
  port = await navigator.serial.requestPort()
  await port.open({ baudRate: 115200 })
  writer = port.writable.getWriter()
  listen(heard)
}

async function listen(heard) {
  const reader = port.readable.getReader(), text = new TextDecoder()
  let line = ''
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      line += text.decode(value, { stream: true })
      const parts = line.split('\n')
      line = parts.pop()
      for (const p of parts) if (p.trim()) heard(p.trim())
    }
  } catch (e) {}
  writer = null
  heard('cable removed')
}

export async function send(text) {
  if (writer) await writer.write(new TextEncoder().encode(text + '\n'))
}
