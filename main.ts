const fs = require('fs')
const input = process.env.MAKEFUN_INPUT_DIR || '/input'
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output'
const [file] = fs.readdirSync(input)
const data = fs.readFileSync(input + '/' + file)
for (let i = 0; i < data.length; i++) {
  if ((data[i] | 32) >= 97 && (data[i] | 32) <= 122) data[i] ^= 32
}
fs.writeFileSync(output + '/' + file.slice(0, -3) + '.out', data)
