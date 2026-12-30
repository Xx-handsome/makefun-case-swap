import fs from 'node:fs'

const input = process.env.MAKEFUN_INPUT_DIR || '/input'
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output'
const [file] = fs.readdirSync(input)
const data = fs.readFileSync(input + '/' + file)

const result = data.map(byte => {
  const lower = byte | 32
  return lower >= 97 && lower <= 122 ? byte ^ 32 : byte
})

fs.writeFileSync(output + '/' + file.slice(0, -3) + '.out', result)
