import { _electron as electron } from 'playwright-core'
import * as path from 'node:path'

const APP_DIR = '/Users/jmac/Desktop/goorm-260623-electron-timer'
const electronBin = path.join(APP_DIR, 'node_modules/electron/dist/Electron.app/Contents/MacOS/Electron')

const env = { ...process.env, NODE_ENV: 'production' }
delete env.ELECTRON_RUN_AS_NODE

const app = await electron.launch({ executablePath: electronBin, args: ['.'], cwd: APP_DIR, env, timeout: 30_000 })
await new Promise(r => setTimeout(r, 3_000))
const page = app.windows().find(w => !w.url().startsWith('devtools://')) ?? await app.firstWindow()
await page.screenshot({ path: '/tmp/analogdesk.png' })
await app.close()
