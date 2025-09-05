import fs from 'node:fs/promises'
import path from 'node:path'

export async function writeToFile(content, filePath){
    // content is an object
    const contentString = JSON.stringify(content) + "\n"
    await fs.appendFile(filePath, contentString, (err)=>{
        if(err){
            console.err('Error writing file: ', err)
            return
        }
    })

    console.log('write to file succeded')
}