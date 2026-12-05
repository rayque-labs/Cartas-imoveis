import {defineConfig} from 'vite';
import {resolve} from 'node:path';
import {readFileSync} from 'node:fs';
export default defineConfig({build:{rollupOptions:{input:{main:resolve(process.cwd(),'index.html'),privacy:resolve(process.cwd(),'privacidade.html')}}},plugins:[{name:'preserve-robots',generateBundle(){this.emitFile({type:'asset',fileName:'robots.txt',source:readFileSync('robots.txt','utf8')});}}]});
