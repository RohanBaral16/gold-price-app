const priceEvent = new EventSource('./price')
let goldPrice = 0

const dialog = document.getElementById('output-dialog')
const form = document.getElementById('gold-investment-form')
form.addEventListener('submit', async (e)=>{
    e.preventDefault()
    const formData = new FormData(form)
    const data = formData.getAll('investment-amount')
    const dataToSend = {
        amount: Number(data[0]),
        price: Number(goldPrice)
    }
    await uploadAmount(dataToSend)
    // data[0] has the amount value now in string, Number(data[0]) is going to give amount in number
})


async function uploadAmount (dataToSend){
    try{
        const res = await fetch(
            './invest',
            {
                method: 'POST',
                headers:{
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dataToSend)
            }
        )
        if(res.ok){
            const dataRecieved = await res.json()
            document.getElementById("investment-summary").innerText = 
            `You just bought ${(dataRecieved.amount/dataRecieved.price).toFixed(2)} tola tola for ${dataToSend.price}. 
            You will receive documentation shortly.
            `
            dialog.showModal()

        }
    }catch(err){
        console.error(err)
    }
}

document.getElementById('output-dialog-btn').addEventListener('click', ()=>{
    dialog.close()
})

// handle price event
priceEvent.onmessage = (event)=>{
    const data = JSON.parse(event.data)
    const price = data.currentPrice
    goldPrice = Number(price).toFixed(2)
    console.log(goldPrice)
    document.getElementById('price-display').textContent = price
}

priceEvent.onerror = ()=>{
    document.getElementById('connection-status').innerText = 'Offline'
}

// handle prive event connection lost


