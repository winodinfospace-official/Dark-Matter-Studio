import sharp from 'sharp'
import {copyFile} from 'node:fs/promises'
for(const font of ['inter','manrope']){
 const base='node_modules/@fontsource-variable/'+font
 await copyFile(base+'/files/'+font+'-latin-wght-normal.woff2',font+'.woff2')
 await copyFile(base+'/LICENSE',font+'-license.txt')
}
for(const file of ['office','meeting','home','chair','desk','storage','materials','kitchen']){
 const image=sharp(file+'.png')
 await image.clone().resize({width:1600,withoutEnlargement:true}).webp({quality:86}).toFile(file+'.webp')
 await image.resize(780).webp({quality:81}).toFile(file+'-small.webp')
}
