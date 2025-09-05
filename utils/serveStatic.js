import fs from 'node:fs/promises'
import { sendResponse } from './sendResponse.js';
import path from 'node:path'
import { getContentType } from './getContentType.js';
export async function serveStatic (req, res, baseDir){
    const resourceFolder = path.join(baseDir, 'public')
    const resourcePath = path.join(
        resourceFolder,
        req.url === '/'?'index.html':req.url
    )
    const ext = path.extname(resourcePath)
    const contentType = getContentType(ext)
    try{
        const content = await fs.readFile(resourcePath)
        sendResponse(res, 200, contentType, content)
    }catch(err){
        if(err.code === 'ENOENT'){
            const content = await fs.readFile(path.join(resourceFolder, '404.html'))
            sendResponse(res, 404, 'text/html', content)
        }else{
            sendResponse(res, 500, 'text/html', `<html><h1>Server error: ${err.code}</h1></html>`)
        }
    }
}