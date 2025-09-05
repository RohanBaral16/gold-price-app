import http, { ServerResponse } from 'http'
import { serveStatic } from './utils/serveStatic.js'
import { sendResponse } from './utils/sendResponse.js'
import { handlePost, handlePriceUpdate } from './routing/routeHandlers.js'

const __dirname = import.meta.dirname // base directory location

const PORT = 8000
const server = http.createServer(async (req, res)=>{
    if(req.url === '/invest' && req.method === 'POST'){
        handlePost(req, res, __dirname)
        return
    }else if(req.url === '/price'){
        return await handlePriceUpdate(req, res)
    }
    console.log('serving static content')
    await serveStatic(req, res, __dirname)
})

server.listen(PORT, ()=>console.log(`Listening on port ${PORT}, click here http://localhost:${PORT}`))