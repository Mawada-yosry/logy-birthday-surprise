const fs=require('node:fs')
const photos=fs.readdirSync('assets/photos').filter(x=>/\.(jpg|jpeg|webp|png|avif|gif)$/i.test(x)).sort()
fs.writeFileSync('assets/photos.js','const photos='+JSON.stringify(photos,null,2))
console.log(photos.length,'photos')
