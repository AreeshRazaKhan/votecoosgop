import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const root = resolve(__dirname, '..')

const SRC = 'C:\\Users\\Dev\\Documents\\GitHub\\russellcleveland\\coos-voter-guide.html'
const html = readFileSync(SRC, 'utf8')

const styleStart = html.indexOf('<style>')
const styleEnd = html.indexOf('</style>')
const css = html.slice(styleStart + '<style>'.length, styleEnd)

const bodyStart = html.indexOf('<body>') + '<body>'.length
const bodyEnd = html.indexOf('<script type="module">')
let body = html.slice(bodyStart, bodyEnd).trim()

const scriptStart = html.indexOf('<script type="module">') + '<script type="module">'.length
const scriptEnd = html.indexOf('</script>', scriptStart)
const script = html.slice(scriptStart, scriptEnd).trim()

body = body.replaceAll('src="candidates/', 'src="/candidates/')

const outCss = resolve(root, 'src/app/voter-guide.css')
const outBody = resolve(root, 'src/components/voter-guide/voter-guide-body.html')
const outScript = resolve(root, 'src/components/voter-guide/voter-guide-script.js')

mkdirSync(dirname(outBody), { recursive: true })
writeFileSync(outCss, css)
writeFileSync(outBody, body)
writeFileSync(outScript, script)

console.log('css bytes:', css.length)
console.log('body bytes:', body.length)
console.log('script bytes:', script.length)
