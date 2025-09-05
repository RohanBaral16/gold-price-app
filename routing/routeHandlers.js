import { sendResponse } from "../utils/sendResponse.js"
import { writeToFile } from "../utils/writeToFile.js"
import path from "node:path"

export async function handlePost(req, res, baseDir){
    // here will be the handle post function
    // it will take, req, res, and parse the body, sanitize the data, log it to a text file, return the response
    let body = ''
    for await(const chunk of req){
        body += chunk
    }
    const parsedBody = JSON.parse(body)
    console.log('we will write this to the text\n', parsedBody.amount, parsedBody.price)
    const contentBuffer = {
        amount: parsedBody.amount,
        price: parsedBody.price, 
        weight: parsedBody.amount/parsedBody.price
    }
    const content = JSON.stringify(contentBuffer)
    console.log(contentBuffer)
    const pathToResource = path.join(baseDir, 'data', 'buyLog.txt')
    await writeToFile(contentBuffer, pathToResource)
    // writing to a text file 


    console.log('sending buy data')
    sendResponse(res, 200, 'application/json', content)
}

export async function handlePriceUpdate(req, res) {
    res.statusCode = 200
    res.setHeader('Content-Type', 'text/event-stream')
    res.setHeader('Connection', 'keep-alive')
    res.setHeader('Cache-Control', 'no-cache')
    setInterval(function(){
        const price = (Math.random()*(250000 - 150000) + 150000).toFixed(2)
        res.write(`data: ${JSON.stringify({currentPrice: price})}\n\n`)
        // write the response here, what should be the content
    }, 8000)
}