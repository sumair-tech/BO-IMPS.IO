import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {viteStaticCopy} from 'vite-plugin-static-copy'

const cesiumBuild = 'node_modules/cesium/Build/Cesium'
export default defineConfig({
 define: {CESIUM_BASE_URL: JSON.stringify('/cesium/')},
 plugins: [react(), viteStaticCopy({targets: ['Assets', 'ThirdParty', 'Workers', 'Widgets']
   .map(directory => ({src: `${cesiumBuild}/${directory}`, dest: 'cesium', rename: {stripBase: 4}}))})],
})
