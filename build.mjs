import fs from 'node:fs'
fs.mkdirSync('dist/server',{recursive:true})
fs.cpSync('public','dist/client',{recursive:true})
fs.copyFileSync('community.mjs','dist/server/index.js')
