import * as fs from "fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(input)[0];
const data = fs.readFileSync(input + "/" + name);
for (const index in data)
  if ((data[index] | 32) >= 97 && (data[index] | 32) <= 122) data[index] ^= 32;
fs.writeFileSync(output + "/" + name.slice(0, -3) + ".out", data);
